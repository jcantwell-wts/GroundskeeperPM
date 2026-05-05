// Utility tools: ID generation, project summary, recent changes, pending items.

import Airtable from "airtable";
import { getAirtableConfig, config } from "../config.js";

function getBase() {
  const { patKey, baseId } = getAirtableConfig();
  return new Airtable({ apiKey: patKey }).base(baseId);
}

export const utilityTools = [
  {
    name: "airtable_get_next_id",
    description: "Get the next available Claude ID for a table within a project (e.g., the next AI-XXX, DEC-XXX).",
    inputSchema: {
      type: "object" as const,
      properties: {
        table: {
          type: "string",
          description: "Table name: Tasks, Milestones, Parking Lot, Decisions, Scope Changes, Meetings, or Invoices",
        },
        project_id: {
          type: "string",
          description: "Airtable record ID of the project (e.g., the Project record's rec... ID)",
        },
      },
      required: ["table", "project_id"],
    },
  },
  {
    name: "airtable_get_project_summary",
    description: "Project manager summary: task status rollups, blocked items, milestone progress, recent activity. Use at session start to understand current project state.",
    inputSchema: {
      type: "object" as const,
      properties: {
        project_id: {
          type: "string",
          description: "Airtable record ID of the project",
        },
        include_details: {
          type: "boolean",
          description: "If true, include lists of blocked/in-progress items (default: true)",
        },
      },
      required: ["project_id"],
    },
  },
  {
    name: "airtable_get_recent_changes",
    description: "Records modified since a given date. Use to see what was updated recently regardless of writer.",
    inputSchema: {
      type: "object" as const,
      properties: {
        project_id: {
          type: "string",
          description: "Airtable record ID of the project",
        },
        since: {
          type: "string",
          description: "ISO date string (e.g., '2026-05-01'). Defaults to 7 days ago.",
        },
        table: {
          type: "string",
          description: "Optional: limit to a specific table",
        },
      },
      required: ["project_id"],
    },
  },
  {
    name: "airtable_get_pending_items",
    description: "Records where Updated_By_MCP is false — i.e., edits made by the portal (Softr / Retool / Glide) or directly in Airtable that the MCP didn't write. Use at session start to see what humans changed.",
    inputSchema: {
      type: "object" as const,
      properties: {
        project_id: {
          type: "string",
          description: "Airtable record ID of the project",
        },
        table: {
          type: "string",
          description: "Optional: limit to a specific table",
        },
      },
      required: ["project_id"],
    },
  },
];

// Build a filter formula scoping a query to a specific project. Project_Record_ID
// is a lookup field on each table containing the linked Project's record ID.
function buildProjectFilter(projectId: string): string {
  return `FIND("${projectId}", ARRAYJOIN({Project_Record_ID}))`;
}

function combineFilters(...filters: string[]): string {
  const validFilters = filters.filter(f => f && f.length > 0);
  if (validFilters.length === 0) return "";
  if (validFilters.length === 1) return validFilters[0];
  return `AND(${validFilters.join(", ")})`;
}

function parseClaudeId(claudeId: string): number {
  const match = claudeId.match(/\d+$/);
  return match ? parseInt(match[0], 10) : 0;
}

function getTableKey(tableName: string): keyof typeof config.idPrefixes {
  const normalized = tableName.toLowerCase().replace(/\s+/g, "");
  if (normalized === "tasks") return "tasks";
  if (normalized === "milestones") return "milestones";
  if (normalized === "parkinglot") return "parkingLot";
  if (normalized === "decisions") return "decisions";
  if (normalized === "scopechanges") return "scopeChanges";
  if (normalized === "meetings") return "meetings";
  if (normalized === "invoices") return "invoices";
  if (normalized === "projectupdates") return "projectUpdates";
  return "tasks";
}

export async function handleUtilityTool(
  name: string,
  args: Record<string, unknown> | undefined
) {
  const base = getBase();

  switch (name) {
    case "airtable_get_next_id": {
      const tableName = args?.table as string;
      const projectId = args?.project_id as string;
      const tableKey = getTableKey(tableName);
      const prefix = config.idPrefixes[tableKey];
      const airtableTableName = config.tables[tableKey];
      const projectFilter = buildProjectFilter(projectId);

      try {
        const table = base(airtableTableName);

        const records = await table.select({
          fields: ["Claude_ID"],
          filterByFormula: projectFilter,
        }).all();

        let maxNumber = 0;
        for (const record of records) {
          const claudeId = record.fields["Claude_ID"] as string;
          if (claudeId && claudeId.startsWith(prefix)) {
            const num = parseClaudeId(claudeId);
            if (num > maxNumber) {
              maxNumber = num;
            }
          }
        }

        const nextNumber = maxNumber + 1;
        const nextId = `${prefix}-${String(nextNumber).padStart(3, "0")}`;

        return {
          content: [{
            type: "text",
            text: JSON.stringify({
              table: tableName,
              project_id: projectId,
              prefix,
              last_used: maxNumber > 0 ? `${prefix}-${String(maxNumber).padStart(3, "0")}` : null,
              next_id: nextId,
            }, null, 2),
          }],
        };
      } catch {
        return {
          content: [{
            type: "text",
            text: JSON.stringify({
              table: tableName,
              project_id: projectId,
              prefix,
              last_used: null,
              next_id: `${prefix}-001`,
            }, null, 2),
          }],
        };
      }
    }

    case "airtable_get_project_summary": {
      const projectId = args?.project_id as string;
      const includeDetails = args?.include_details !== false;
      const projectFilter = buildProjectFilter(projectId);

      interface TaskItem {
        claude_id: string;
        task: string;
        status: string;
        priority?: string;
        milestone?: string;
      }

      interface MilestoneItem {
        claude_id: string;
        name: string;
        status: string;
        progress?: number;
        phase?: string;
      }

      interface ParkingLotItem {
        claude_id: string;
        item: string;
        status: string;
        category?: string;
      }

      interface ScopeChangeItem {
        claude_id: string;
        description: string;
        status: string;
        classification?: string;
        disposition?: string;
        days_since_identified: number;
      }

      const summary: {
        project_id: string;
        generated_at: string;
        tasks: {
          total: number;
          by_status: Record<string, number>;
          blocked: TaskItem[];
          in_progress: TaskItem[];
          recently_completed: TaskItem[];
        };
        milestones: {
          total: number;
          by_status: Record<string, number>;
          active: MilestoneItem[];
        };
        parking_lot: {
          total: number;
          open: number;
          awaiting_info: number;
          items_needing_attention: ParkingLotItem[];
        };
        decisions: {
          total: number;
          active: number;
        };
        scope_changes: {
          total: number;
          under_discussion: number;
          absorbed: number;
          billed_separately: number;
          declined: number;
          pending_acknowledgment: number;
          total_estimated_cost: number;
          total_actual_cost: number;
          estimate_variance: number;
          aging_items: ScopeChangeItem[];
        };
      } = {
        project_id: projectId,
        generated_at: new Date().toISOString(),
        tasks: {
          total: 0,
          by_status: {},
          blocked: [],
          in_progress: [],
          recently_completed: [],
        },
        milestones: {
          total: 0,
          by_status: {},
          active: [],
        },
        parking_lot: {
          total: 0,
          open: 0,
          awaiting_info: 0,
          items_needing_attention: [],
        },
        decisions: {
          total: 0,
          active: 0,
        },
        scope_changes: {
          total: 0,
          under_discussion: 0,
          absorbed: 0,
          billed_separately: 0,
          declined: 0,
          pending_acknowledgment: 0,
          total_estimated_cost: 0,
          total_actual_cost: 0,
          estimate_variance: 0,
          aging_items: [],
        },
      };

      // Tasks
      try {
        const tasksTable = base(config.tables.tasks);
        const tasks = await tasksTable.select({
          fields: ["Claude_ID", "Task", "Status", "Priority", "Milestone"],
          filterByFormula: projectFilter,
        }).all();

        summary.tasks.total = tasks.length;

        for (const record of tasks) {
          const status = (record.fields["Status"] as string) || "Unknown";
          summary.tasks.by_status[status] = (summary.tasks.by_status[status] || 0) + 1;

          if (includeDetails) {
            const item: TaskItem = {
              claude_id: record.fields["Claude_ID"] as string,
              task: record.fields["Task"] as string,
              status,
              priority: record.fields["Priority"] as string,
            };

            if (status === "BLOCKED") {
              summary.tasks.blocked.push(item);
            } else if (status === "IN PROGRESS") {
              summary.tasks.in_progress.push(item);
            } else if (status === "COMPLETE") {
              if (summary.tasks.recently_completed.length < 10) {
                summary.tasks.recently_completed.push(item);
              }
            }
          }
        }
      } catch {
        // Continue if table unavailable
      }

      // Milestones
      try {
        const milestonesTable = base(config.tables.milestones);
        const milestones = await milestonesTable.select({
          fields: ["Claude_ID", "Milestone name", "Status", "Progress_Percent", "Phase"],
          filterByFormula: projectFilter,
        }).all();

        summary.milestones.total = milestones.length;

        for (const record of milestones) {
          const status = (record.fields["Status"] as string) || "Unknown";
          summary.milestones.by_status[status] = (summary.milestones.by_status[status] || 0) + 1;

          if (includeDetails && status !== "Complete") {
            summary.milestones.active.push({
              claude_id: record.fields["Claude_ID"] as string,
              name: record.fields["Milestone name"] as string,
              status,
              progress: record.fields["Progress_Percent"] as number,
              phase: record.fields["Phase"] as string,
            });
          }
        }
      } catch {
        // Continue if table unavailable
      }

      // Parking Lot
      try {
        const parkingLotTable = base(config.tables.parkingLot);
        const parkingLot = await parkingLotTable.select({
          fields: ["Claude_ID", "Item", "Status", "Category"],
          filterByFormula: projectFilter,
        }).all();

        summary.parking_lot.total = parkingLot.length;

        for (const record of parkingLot) {
          const status = (record.fields["Status"] as string) || "Open";

          if (status === "Open") summary.parking_lot.open++;
          else if (status === "Awaiting Info") summary.parking_lot.awaiting_info++;

          if (includeDetails && (status === "Open" || status === "Awaiting Info")) {
            summary.parking_lot.items_needing_attention.push({
              claude_id: record.fields["Claude_ID"] as string,
              item: record.fields["Item"] as string,
              status,
              category: record.fields["Category"] as string,
            });
          }
        }
      } catch {
        // Continue if table unavailable
      }

      // Decisions
      try {
        const decisionsTable = base(config.tables.decisions);
        const decisions = await decisionsTable.select({
          fields: ["Claude_ID", "Status"],
          filterByFormula: projectFilter,
        }).all();

        summary.decisions.total = decisions.length;
        for (const record of decisions) {
          if ((record.fields["Status"] as string) === "Active") {
            summary.decisions.active++;
          }
        }
      } catch {
        // Continue if table unavailable
      }

      // Scope Changes
      try {
        const scopeChangesTable = base(config.tables.scopeChanges);
        const scopeChanges = await scopeChangesTable.select({
          fields: [
            "Claude_ID", "Description", "Status", "Classification", "Disposition",
            "Client Acknowledgment", "Date Identified",
            "Hours Estimate", "Cost Estimate", "Hours Actual", "Cost Actual",
          ],
          filterByFormula: projectFilter,
        }).all();

        summary.scope_changes.total = scopeChanges.length;
        const now = new Date();

        for (const record of scopeChanges) {
          const disposition = (record.fields["Disposition"] as string) || "Under Discussion";
          const clientAck = record.fields["Client Acknowledgment"] as string;
          const dateIdentified = record.fields["Date Identified"] as string;
          const costEstimate = record.fields["Cost Estimate"] as number;
          const costActual = record.fields["Cost Actual"] as number;

          if (disposition === "Under Discussion") summary.scope_changes.under_discussion++;
          else if (disposition === "Absorbed") summary.scope_changes.absorbed++;
          else if (disposition === "Billed Separately") summary.scope_changes.billed_separately++;
          else if (disposition === "Declined") summary.scope_changes.declined++;

          if (clientAck === "Pending" || clientAck === "No") {
            summary.scope_changes.pending_acknowledgment++;
          }

          if (costEstimate) summary.scope_changes.total_estimated_cost += costEstimate;
          if (costActual) summary.scope_changes.total_actual_cost += costActual;

          if (includeDetails && disposition === "Under Discussion" && dateIdentified) {
            const identifiedDate = new Date(dateIdentified);
            const daysSince = Math.floor((now.getTime() - identifiedDate.getTime()) / (1000 * 60 * 60 * 24));
            if (daysSince > 30) {
              const desc = record.fields["Description"] as string;
              summary.scope_changes.aging_items.push({
                claude_id: record.fields["Claude_ID"] as string,
                description: desc ? (desc.length > 100 ? desc.substring(0, 100) + "..." : desc) : "",
                status: disposition,
                classification: record.fields["Classification"] as string,
                disposition,
                days_since_identified: daysSince,
              });
            }
          }
        }

        summary.scope_changes.estimate_variance =
          summary.scope_changes.total_actual_cost - summary.scope_changes.total_estimated_cost;
      } catch {
        // Continue if table unavailable
      }

      return {
        content: [{
          type: "text",
          text: JSON.stringify(summary, null, 2),
        }],
      };
    }

    case "airtable_get_recent_changes": {
      const projectId = args?.project_id as string;
      const sinceArg = args?.since as string | undefined;
      const tableFilter = args?.table as string | undefined;
      const projectFilter = buildProjectFilter(projectId);

      const since = sinceArg
        ? new Date(sinceArg)
        : new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      const sinceISO = since.toISOString();

      interface ChangeRecord {
        claude_id: string;
        table: string;
        name: string;
        status?: string;
        last_modified: string;
        modified_source?: string;
      }

      const changes: ChangeRecord[] = [];

      const tablesToCheck = tableFilter
        ? [{ name: getTableKey(tableFilter), airtable: config.tables[getTableKey(tableFilter) as keyof typeof config.tables] }]
        : [
            { name: "tasks", airtable: config.tables.tasks },
            { name: "milestones", airtable: config.tables.milestones },
            { name: "parking_lot", airtable: config.tables.parkingLot },
            { name: "decisions", airtable: config.tables.decisions },
            { name: "scope_changes", airtable: config.tables.scopeChanges },
            { name: "meetings", airtable: config.tables.meetings },
            { name: "invoices", airtable: config.tables.invoices },
          ];

      for (const { name: tableName, airtable: airtableTableName } of tablesToCheck) {
        try {
          const table = base(airtableTableName);
          const nameField =
            tableName === "tasks" ? "Task"
            : tableName === "milestones" ? "Milestone name"
            : tableName === "parking_lot" ? "Item"
            : tableName === "scope_changes" ? "Description"
            : tableName === "meetings" ? "Meeting_Type"
            : tableName === "invoices" ? "Invoice ID"
            : "Topic";

          const records = await table.select({
            fields: ["Claude_ID", "Last_Modified_At", "Last_Modified_Source", "Status", nameField],
            filterByFormula: projectFilter,
          }).all();

          for (const record of records) {
            const lastModified = record.fields["Last_Modified_At"] as string;
            if (lastModified && new Date(lastModified) >= since) {
              changes.push({
                claude_id: record.fields["Claude_ID"] as string,
                table: tableName,
                name: record.fields[nameField] as string,
                status: record.fields["Status"] as string,
                last_modified: lastModified,
                modified_source: record.fields["Last_Modified_Source"] as string,
              });
            }
          }
        } catch {
          // Continue if table unavailable
        }
      }

      changes.sort((a, b) => new Date(b.last_modified).getTime() - new Date(a.last_modified).getTime());

      return {
        content: [{
          type: "text",
          text: JSON.stringify({
            project_id: projectId,
            since: sinceISO,
            total_changes: changes.length,
            changes,
          }, null, 2),
        }],
      };
    }

    case "airtable_get_pending_items": {
      const projectId = args?.project_id as string;
      const tableFilter = args?.table as string | undefined;
      const projectFilter = buildProjectFilter(projectId);
      // "Pending" = not written by the MCP. Updated_By_MCP is unset (false or empty)
      // for portal/Airtable-direct edits; the MCP sets it to true on every write.
      const pendingFilter = "NOT({Updated_By_MCP})";

      interface PendingItem {
        claude_id: string;
        table: string;
        name: string;
        status?: string;
        last_modified?: string;
        modified_source?: string;
      }

      const pendingItems: PendingItem[] = [];

      const tablesToCheck = tableFilter
        ? [{ name: getTableKey(tableFilter), airtable: config.tables[getTableKey(tableFilter) as keyof typeof config.tables] }]
        : [
            { name: "tasks", airtable: config.tables.tasks },
            { name: "milestones", airtable: config.tables.milestones },
            { name: "parking_lot", airtable: config.tables.parkingLot },
            { name: "decisions", airtable: config.tables.decisions },
            { name: "scope_changes", airtable: config.tables.scopeChanges },
            { name: "meetings", airtable: config.tables.meetings },
            { name: "invoices", airtable: config.tables.invoices },
          ];

      for (const { name: tableName, airtable: airtableTableName } of tablesToCheck) {
        try {
          const table = base(airtableTableName);
          const nameField =
            tableName === "tasks" ? "Task"
            : tableName === "milestones" ? "Milestone name"
            : tableName === "parking_lot" ? "Item"
            : tableName === "scope_changes" ? "Description"
            : tableName === "meetings" ? "Meeting_Type"
            : tableName === "invoices" ? "Invoice ID"
            : "Topic";

          const combinedFilter = combineFilters(projectFilter, pendingFilter);
          const records = await table.select({
            fields: ["Claude_ID", "Last_Modified_At", "Last_Modified_Source", "Status", nameField],
            filterByFormula: combinedFilter,
          }).all();

          for (const record of records) {
            pendingItems.push({
              claude_id: record.fields["Claude_ID"] as string,
              table: tableName,
              name: record.fields[nameField] as string,
              status: record.fields["Status"] as string,
              last_modified: record.fields["Last_Modified_At"] as string,
              modified_source: record.fields["Last_Modified_Source"] as string,
            });
          }
        } catch {
          // Continue if table unavailable
        }
      }

      pendingItems.sort((a, b) => {
        if (!a.last_modified) return 1;
        if (!b.last_modified) return -1;
        return new Date(b.last_modified).getTime() - new Date(a.last_modified).getTime();
      });

      return {
        content: [{
          type: "text",
          text: JSON.stringify({
            project_id: projectId,
            total_pending: pendingItems.length,
            items: pendingItems,
            action_required: pendingItems.length > 0
              ? "These were edited by the portal or directly in Airtable. Review them, then update via airtable_update_record (which marks them as MCP-acknowledged)."
              : "No portal/manual edits pending review.",
          }, null, 2),
        }],
      };
    }

    default:
      return {
        content: [{ type: "text", text: `Unknown tool: ${name}` }],
        isError: true,
      };
  }
}
