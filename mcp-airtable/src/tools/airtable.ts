// Airtable CRUD tools.
//
// On every create/update, the MCP stamps the record with:
//   - Updated_By_MCP = true   (boolean — useful as an automation trigger)
//   - Last_Modified_Source = "Claude"  (single-select — human-readable writer)
//
// Portal/manual writers (Softr, Retool, Airtable directly) are expected to
// leave Updated_By_MCP = false and stamp Last_Modified_Source themselves
// (typically via an Airtable automation watching for changes from those sources).

import Airtable, { FieldSet } from "airtable";
import {
  getAirtableConfig,
  getTableName,
  getFieldMapping,
  TABLES_WITH_WRITER_ATTRIBUTION,
} from "../config.js";

type AirtableFields = Partial<FieldSet>;

function getBase() {
  const { patKey, baseId } = getAirtableConfig();
  return new Airtable({ apiKey: patKey }).base(baseId);
}

// Tool definitions surfaced to Claude.
export const airtableTools = [
  {
    name: "airtable_list_records",
    description: "List records from an Airtable table with optional filtering",
    inputSchema: {
      type: "object" as const,
      properties: {
        table: {
          type: "string",
          description: "Table name: Tasks, Milestones, Parking Lot, Decisions, Scope Changes, Meetings, Invoices, or Project Updates",
        },
        filter: {
          type: "object",
          description: "Optional filter object, e.g., {status: 'TODO', owner: 'Jane'}",
        },
        fields: {
          type: "array",
          items: { type: "string" },
          description: "Optional list of fields to return",
        },
        max_records: {
          type: "number",
          description: "Maximum number of records to return (default: 100)",
        },
      },
      required: ["table"],
    },
  },
  {
    name: "airtable_get_record",
    description: "Get a single record by Claude_ID or Airtable record ID. When the same base hosts multiple projects, pass project_id to disambiguate — Claude_IDs are project-scoped and the same ID can exist in multiple projects.",
    inputSchema: {
      type: "object" as const,
      properties: {
        table: {
          type: "string",
          description: "Table name: Tasks, Milestones, Parking Lot, Decisions, Scope Changes, Meetings, Invoices, or Project Updates",
        },
        claude_id: {
          type: "string",
          description: "Claude ID (e.g., AI-001, MS-003)",
        },
        airtable_id: {
          type: "string",
          description: "Airtable record ID (e.g., rec...)",
        },
        project_id: {
          type: "string",
          description: "Optional Airtable record ID of the project. Required when the base hosts multiple projects and you look up by claude_id, to avoid collisions across projects.",
        },
      },
      required: ["table"],
    },
  },
  {
    name: "airtable_create_record",
    description: "Create a new record in Airtable. The MCP stamps Updated_By_MCP=true and Last_Modified_Source='Claude' on every write.",
    inputSchema: {
      type: "object" as const,
      properties: {
        table: {
          type: "string",
          description: "Table name: Tasks, Milestones, Parking Lot, Decisions, Scope Changes, Meetings, Invoices, or Project Updates",
        },
        claude_id: {
          type: "string",
          description: "Claude ID to assign (optional — generate via airtable_get_next_id if omitted)",
        },
        fields: {
          type: "object",
          description: "Field values to set",
        },
      },
      required: ["table", "fields"],
    },
  },
  {
    name: "airtable_update_record",
    description: "Update an existing record in Airtable. Stamps Updated_By_MCP=true and Last_Modified_Source='Claude'. When the same base hosts multiple projects, pass project_id to disambiguate.",
    inputSchema: {
      type: "object" as const,
      properties: {
        table: {
          type: "string",
          description: "Table name: Tasks, Milestones, Parking Lot, Decisions, Scope Changes, Meetings, Invoices, or Project Updates",
        },
        claude_id: {
          type: "string",
          description: "Claude ID of record to update",
        },
        fields: {
          type: "object",
          description: "Field values to update",
        },
        project_id: {
          type: "string",
          description: "Optional Airtable record ID of the project. Required when the base hosts multiple projects and Claude_IDs may collide across them.",
        },
      },
      required: ["table", "claude_id", "fields"],
    },
  },
  {
    name: "airtable_delete_record",
    description: "Delete a record from Airtable. When the same base hosts multiple projects, pass project_id to disambiguate.",
    inputSchema: {
      type: "object" as const,
      properties: {
        table: {
          type: "string",
          description: "Table name: Tasks, Milestones, Parking Lot, Decisions, Scope Changes, Meetings, Invoices, or Project Updates",
        },
        claude_id: {
          type: "string",
          description: "Claude ID of record to delete",
        },
        project_id: {
          type: "string",
          description: "Optional Airtable record ID of the project. Required when the base hosts multiple projects and Claude_IDs may collide across them.",
        },
      },
      required: ["table", "claude_id"],
    },
  },
];

// Build an Airtable filterByFormula from a simple {field: value} object.
function buildFilterFormula(filter: Record<string, unknown>, fieldMapping: Record<string, string>): string {
  const conditions = Object.entries(filter).map(([key, value]) => {
    const airtableField = fieldMapping[key] || key;
    if (typeof value === "string") {
      return `{${airtableField}} = "${value}"`;
    }
    return `{${airtableField}} = ${value}`;
  });

  if (conditions.length === 0) return "";
  if (conditions.length === 1) return conditions[0];
  return `AND(${conditions.join(", ")})`;
}

function mapFieldsToAirtable(
  fields: Record<string, unknown>,
  fieldMapping: Record<string, string>
): Record<string, unknown> {
  const mapped: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(fields)) {
    const airtableKey = fieldMapping[key] || key;
    mapped[airtableKey] = value;
  }
  return mapped;
}

function mapFieldsFromAirtable(fields: Record<string, unknown>, fieldMapping: Record<string, string>): Record<string, unknown> {
  const reverseMapping: Record<string, string> = {};
  for (const [claude, airtable] of Object.entries(fieldMapping)) {
    reverseMapping[airtable] = claude;
  }

  const mapped: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(fields)) {
    const claudeKey = reverseMapping[key] || key;
    mapped[claudeKey] = value;
  }
  return mapped;
}

// Find a record by Claude_ID. When the same base hosts multiple projects,
// pass projectId so we don't accidentally hit a collision from another project.
async function findByClaudeId(
  table: Airtable.Table<Airtable.FieldSet>,
  claudeId: string,
  projectId?: string,
): Promise<Airtable.Record<Airtable.FieldSet> | null> {
  const claudeIdEscaped = claudeId.replace(/"/g, '\\"');
  let formula = `{Claude_ID} = "${claudeIdEscaped}"`;

  if (projectId) {
    const projectIdEscaped = projectId.replace(/"/g, '\\"');
    // Project_Record_ID is a lookup field on each table that returns the
    // linked Project record ID. ARRAYJOIN handles the linked-record array.
    formula = `AND(${formula}, FIND("${projectIdEscaped}", ARRAYJOIN({Project_Record_ID})) > 0)`;
  }

  const records = await table.select({
    filterByFormula: formula,
    maxRecords: 1,
  }).firstPage();

  return records.length > 0 ? records[0] : null;
}

// Stamp writer-attribution fields on a write payload, but only for tables that
// actually have those fields.
function stampWriterAttribution(
  airtableFields: Record<string, unknown>,
  tableName: string,
): void {
  if (TABLES_WITH_WRITER_ATTRIBUTION.includes(tableName)) {
    airtableFields["Updated_By_MCP"] = true;
    airtableFields["Last_Modified_Source"] = "Claude";
  }
}

export async function handleAirtableTool(name: string, args: Record<string, unknown> | undefined) {
  const base = getBase();
  const tableName = getTableName(args?.table as string);
  const table = base(tableName);
  const fieldMapping = getFieldMapping(args?.table as string);

  switch (name) {
    case "airtable_list_records": {
      const filter = args?.filter as Record<string, unknown> | undefined;
      const fields = args?.fields as string[] | undefined;
      const maxRecords = (args?.max_records as number) || 100;

      const selectOptions: Airtable.SelectOptions<Airtable.FieldSet> = {
        maxRecords,
      };

      if (filter) {
        selectOptions.filterByFormula = buildFilterFormula(filter, fieldMapping);
      }

      if (fields) {
        selectOptions.fields = fields.map(f => fieldMapping[f] || f);
      }

      const records = await table.select(selectOptions).all();

      const results = records.map(record => ({
        airtable_id: record.id,
        ...mapFieldsFromAirtable(record.fields, fieldMapping),
      }));

      return {
        content: [{
          type: "text",
          text: JSON.stringify({ records: results, count: results.length }, null, 2),
        }],
      };
    }

    case "airtable_get_record": {
      const claudeId = args?.claude_id as string | undefined;
      const airtableId = args?.airtable_id as string | undefined;
      const projectId = args?.project_id as string | undefined;

      let record: Airtable.Record<Airtable.FieldSet> | null = null;

      if (airtableId) {
        record = await table.find(airtableId);
      } else if (claudeId) {
        record = await findByClaudeId(table, claudeId, projectId);
      }

      if (!record) {
        return {
          content: [{ type: "text", text: JSON.stringify({ error: "Record not found" }) }],
          isError: true,
        };
      }

      return {
        content: [{
          type: "text",
          text: JSON.stringify({
            airtable_id: record.id,
            ...mapFieldsFromAirtable(record.fields, fieldMapping),
          }, null, 2),
        }],
      };
    }

    case "airtable_create_record": {
      const claudeId = args?.claude_id as string | undefined;
      const fields = args?.fields as Record<string, unknown>;

      const airtableFields = mapFieldsToAirtable(fields, fieldMapping);

      if (claudeId) {
        airtableFields["Claude_ID"] = claudeId;
      }

      stampWriterAttribution(airtableFields, tableName);

      const record = await table.create(airtableFields as AirtableFields);
      const finalClaudeId = (record.fields as Record<string, unknown>)["Claude_ID"] as string || claudeId;

      return {
        content: [{
          type: "text",
          text: JSON.stringify({
            success: true,
            airtable_id: record.id,
            claude_id: finalClaudeId,
          }, null, 2),
        }],
      };
    }

    case "airtable_update_record": {
      const claudeId = args?.claude_id as string;
      const fields = args?.fields as Record<string, unknown>;
      const projectId = args?.project_id as string | undefined;

      const record = await findByClaudeId(table, claudeId, projectId);
      if (!record) {
        return {
          content: [{
            type: "text",
            text: JSON.stringify({ error: "Record not found", claude_id: claudeId, project_id: projectId }),
          }],
          isError: true,
        };
      }

      const airtableFields = mapFieldsToAirtable(fields, fieldMapping);
      stampWriterAttribution(airtableFields, tableName);

      const updated = await table.update(record.id, airtableFields as AirtableFields);

      return {
        content: [{
          type: "text",
          text: JSON.stringify({
            success: true,
            airtable_id: updated.id,
            claude_id: claudeId,
          }, null, 2),
        }],
      };
    }

    case "airtable_delete_record": {
      const claudeId = args?.claude_id as string;
      const projectId = args?.project_id as string | undefined;

      const record = await findByClaudeId(table, claudeId, projectId);
      if (!record) {
        return {
          content: [{
            type: "text",
            text: JSON.stringify({ error: "Record not found", claude_id: claudeId, project_id: projectId }),
          }],
          isError: true,
        };
      }

      await table.destroy(record.id);

      return {
        content: [{
          type: "text",
          text: JSON.stringify({ success: true, claude_id: claudeId, deleted_airtable_id: record.id }, null, 2),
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
