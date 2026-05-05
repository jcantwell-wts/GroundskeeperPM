// Airtable configuration and table mappings.
//
// Override the table names or field labels here if your Airtable base
// uses different conventions. The canonical schema and the matching
// CSV templates ship in the setup/ folder of this package.

export const config = {
  // Table names in Airtable.
  // Change these only if your base uses different table names.
  tables: {
    tasks: "Tasks",
    milestones: "Milestones",
    parkingLot: "Parking Lot",
    decisions: "Decisions",
    projectUpdates: "Project Updates",
    scopeChanges: "Scope Changes",
    meetings: "Meetings",
    invoices: "Invoices",
    users: "Users",
    projects: "Projects",
  },

  // Field mappings: Claude-side field name -> Airtable field name.
  // The Claude side keeps short snake_case identifiers; the Airtable side
  // can be anything you set up in your base.
  fieldMappings: {
    tasks: {
      claude_id: "Claude_ID",
      action: "Task",
      owner: "Assignees",
      priority: "Priority",
      status: "Status",
      deadline: "Deadline",
      category: "Category",
      description: "Description",
      project: "Project",
      milestone: "Milestone",
      last_modified_source: "Last_Modified_Source",
      last_modified_at: "Last_Modified_At",
      updated_by_mcp: "Updated_By_MCP",
    },
    milestones: {
      claude_id: "Claude_ID",
      name: "Milestone name",
      description: "Description",
      target_date: "Target Date",
      actual_date: "Completed at",
      status: "Status",
      phase: "Phase",
      progress: "Progress_Percent",
      project: "Project",
      tasks: "Tasks",
      last_modified_source: "Last_Modified_Source",
      last_modified_at: "Last_Modified_At",
      updated_by_mcp: "Updated_By_MCP",
    },
    parkingLot: {
      claude_id: "Claude_ID",
      item: "Item",
      context: "Context",
      status: "Status",
      category: "Category",
      added_date: "Added_Date",
      resolution: "Resolution",
      resolved_date: "Resolved_Date",
      related_decision: "Related_Decision",
      project: "Project",
      last_modified_source: "Last_Modified_Source",
      last_modified_at: "Last_Modified_At",
      updated_by_mcp: "Updated_By_MCP",
    },
    decisions: {
      claude_id: "Claude_ID",
      date: "Date",
      topic: "Topic",
      decision: "Decision",
      rationale: "Rationale",
      personnel: "Personnel",
      impact: "Impact",
      status: "Status",
      superseded_by: "Superseded_By",
      project: "Project",
      last_modified_source: "Last_Modified_Source",
      last_modified_at: "Last_Modified_At",
      updated_by_mcp: "Updated_By_MCP",
    },
    projectUpdates: {
      claude_id: "Claude_ID",
      title: "Update detail",
      notes: "Update Notes",
      week_of: "Week Of",
      project: "Project",
    },
    // Lowercase alias for "Project Updates" lookup
    projectupdates: {
      claude_id: "Claude_ID",
      title: "Update detail",
      notes: "Update Notes",
      week_of: "Week Of",
      project: "Project",
    },
    scopeChanges: {
      claude_id: "Claude_ID",
      project: "Project",
      date_identified: "Date Identified",
      description: "Description",
      requestor: "Requestor",
      classification: "Classification",
      disposition: "Disposition",
      status: "Status",

      hours_estimate: "Hours Estimate",
      cost_estimate: "Cost Estimate",
      hours_actual: "Hours Actual",
      cost_actual: "Cost Actual",

      value_client: "Value Exchange (Client)",
      value_consultant: "Value Exchange (Consultant)",
      strategic_alignment: "Strategic Alignment",
      notes: "Notes",

      client_acknowledgment: "Client Acknowledgment",
      acknowledgment_date: "Acknowledgment Date",
      acknowledgment_notes: "Acknowledgment Notes",

      related_decisions: "Related Decisions",
      related_actions: "Related Actions",
      related_parking_lot: "Related Parking Lot",

      last_modified_source: "Last_Modified_Source",
      last_modified_at: "Last_Modified_At",
      updated_by_mcp: "Updated_By_MCP",
    },
    // Lowercase alias for "Scope Changes" lookup
    scopechanges: {
      claude_id: "Claude_ID",
      project: "Project",
      date_identified: "Date Identified",
      description: "Description",
      requestor: "Requestor",
      classification: "Classification",
      disposition: "Disposition",
      status: "Status",

      hours_estimate: "Hours Estimate",
      cost_estimate: "Cost Estimate",
      hours_actual: "Hours Actual",
      cost_actual: "Cost Actual",

      value_client: "Value Exchange (Client)",
      value_consultant: "Value Exchange (Consultant)",
      strategic_alignment: "Strategic Alignment",
      notes: "Notes",

      client_acknowledgment: "Client Acknowledgment",
      acknowledgment_date: "Acknowledgment Date",
      acknowledgment_notes: "Acknowledgment Notes",

      related_decisions: "Related Decisions",
      related_actions: "Related Actions",
      related_parking_lot: "Related Parking Lot",

      last_modified_source: "Last_Modified_Source",
      last_modified_at: "Last_Modified_At",
      updated_by_mcp: "Updated_By_MCP",
    },
    invoices: {
      claude_id: "Claude_ID",
      invoice_id: "Invoice ID",
      sent_date: "Invoiced date",
      service_period_start: "Service Period Start",
      service_period_end: "Service Period End",
      amount: "Amount",
      due_date: "Due Date",
      payment_date: "Payment Date",
      payment_link: "Payment Link",
      status: "Status",
      notes: "Notes",
      project: "Project",
      last_modified_source: "Last_Modified_Source",
      last_modified_at: "Last_Modified_At",
      updated_by_mcp: "Updated_By_MCP",
    },
    meetings: {
      claude_id: "Claude_ID",
      meeting_date: "Meeting_Date",
      meeting_type: "Meeting_Type",
      status: "Status",
      attendees: "Attendees",
      duration_minutes: "Duration_Minutes",
      notes: "Notes",
      transcript_source: "Transcript_Source",
      transcript_id: "Transcript_ID",
      project: "Project",
      last_modified_source: "Last_Modified_Source",
      last_modified_at: "Last_Modified_At",
      updated_by_mcp: "Updated_By_MCP",
    },
  },

  // Status value mappings: canonical (markdown-template) value -> Airtable value.
  // The defaults below match what the Groundskeeper templates use. Update either side
  // if your Airtable single-select fields use different labels.
  statusMappings: {
    tasks: {
      TODO: "TODO",
      "IN PROGRESS": "IN PROGRESS",
      "IN REVIEW": "IN REVIEW",
      BLOCKED: "BLOCKED",
      COMPLETE: "COMPLETE",
    },
    milestones: {
      "Not Started": "Not Started",
      "In Progress": "In Progress",
      "In Review": "In Review",
      Approved: "Approved",
      Complete: "Complete",
      Blocked: "Blocked",
    },
    parkingLot: {
      Open: "Open",
      "Awaiting Info": "Awaiting Info",
      Future: "Future",
      Closed: "Closed",
    },
    decisions: {
      Active: "Active",
      "Under Review": "Under Review",
      Superseded: "Superseded",
    },
    scopeChanges: {
      "Under Discussion": "Under Discussion",
      Absorbed: "Absorbed",
      "Billed Separately": "Billed Separately",
      Declined: "Declined",
    },
    invoices: {
      Draft: "Draft",
      Sent: "Sent",
      Paid: "Paid",
      Overdue: "Overdue",
      Disputed: "Disputed",
      Voided: "Voided",
    },
    meetings: {
      Completed: "Completed",
      Cancelled: "Cancelled",
      Rescheduled: "Rescheduled",
      "No-Show": "No-Show",
    },
  },

  // ID prefix per table — used by airtable_get_next_id.
  idPrefixes: {
    tasks: "AI",
    milestones: "MS",
    parkingLot: "PL",
    decisions: "DEC",
    projectUpdates: "PU",
    scopeChanges: "SC",
    invoices: "INV",
    meetings: "MTG",
  },
};

// Tables that carry the writer-attribution fields. Project Updates is the
// one core table that does not — its records are append-only weekly summaries
// and don't need provenance tracking.
export const TABLES_WITH_WRITER_ATTRIBUTION = [
  "Tasks",
  "Milestones",
  "Parking Lot",
  "Decisions",
  "Scope Changes",
  "Invoices",
  "Meetings",
];

// Read Airtable credentials from environment variables.
export function getAirtableConfig() {
  const patKey = process.env.AIRTABLE_PAT_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;

  if (!patKey || !baseId) {
    throw new Error(
      "Missing AIRTABLE_PAT_KEY or AIRTABLE_BASE_ID environment variables. " +
        "Copy .env.example to .env and fill in your credentials."
    );
  }

  return { patKey, baseId };
}

// Resolve a user-provided table identifier to an Airtable table name.
export function getTableName(tableId: string): string {
  const key = tableId.toLowerCase().replace(/[^a-z]/g, "") as keyof typeof config.tables;
  return config.tables[key] || tableId;
}

// Resolve the field-name mapping for a given table.
export function getFieldMapping(tableId: string): Record<string, string> {
  const key = tableId.toLowerCase().replace(/[^a-z]/g, "") as keyof typeof config.fieldMappings;
  return config.fieldMappings[key] || {};
}
