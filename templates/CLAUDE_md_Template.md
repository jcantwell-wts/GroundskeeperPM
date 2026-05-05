# [Project Name] - Session Guidelines

<!--
  CLAUDE.md TEMPLATE
  ==================
  This file is automatically loaded at the start of every Claude Code session.
  Keep it lean — under 200 lines if possible. Extract detailed reference
  information into separate files under .claude/reference/.

  Replace all [BRACKETED] placeholders with your project specifics.
-->

**Last Updated:** [YYYY-MM-DD]

## Quick Reference

**Client:** [Client Name]
**Consultant/Team:** [Your Name / Team Name]
**Engagement:** [Brief description — e.g., "Fractional CTO", "Platform Migration", "Process Automation"]
**Project Kickoff:** [Date]

---

## Reference Documents (Load As Needed)

<!--
  List reference docs that contain detailed information you don't need every session.
  The "Load When Needed For" column tells your assistant when to pull each file.
-->

| Reference File | Load When Needed For |
|----------------|---------------------|
| [.claude/reference/[Project]_Client_Profile.md](.claude/reference/[Project]_Client_Profile.md) | Client context, discovery, onboarding, proposals |
| [.claude/reference/[Project]_Contract_Summary.md](.claude/reference/[Project]_Contract_Summary.md) | Scope questions, scope creep evaluation, pricing, deliverables |
| [.claude/reference/[Project]_Personnel.md](.claude/reference/[Project]_Personnel.md) | Personnel questions, org structure, who owns what |
| [.claude/reference/[Project]_Tech_Stack.md](.claude/reference/[Project]_Tech_Stack.md) | Vendor evaluation, tech stack questions, integrations |
| [.claude/reference/[Project]_Strategic_Context.md](.claude/reference/[Project]_Strategic_Context.md) | Strategic planning, business context, roadmap work |
<!-- Add more reference docs as your project grows -->

---

## File Organization

<!--
  Map your actual directory structure here. This tells the assistant where
  everything lives so it doesn't have to search.
-->

```
/[ProjectRoot]
├── CLAUDE.md                    # This file - lean session context
├── Master_Project_Doc.md        # Comprehensive project state
├── ActionItems.md               # Action items tracker
├── ParkingLot.md               # Open questions
├── DecisionLog.md               # Major decisions
├── ScopeCreep.md               # Scope changes
├── MeetingLog.md               # Meeting attendance tracking
├── Milestones.md                # Phase milestones (optional)
├── Project_Updates.md           # Weekly status summaries (optional)
├── Invoices.md                  # Invoice tracker (optional)
│
├── SharedDocs/                  # Client deliverables
│
├── Notes/                       # Working notes
│   ├── Processed/               # Notes reviewed and extracted
│   └── Archive/                 # Archived notes
├── Transcripts/                 # Meeting transcripts
│   ├── Processed/               # Transcripts reviewed and data extracted
│   └── Archive/                 # Archived transcripts
│
└── .claude/
    ├── reference/               # Reference docs (load on-demand)
    ├── skills/                  # Claude skills (reusable workflows)
    └── processes/               # Process guides
```

---

## File Naming Standards

<!--
  Consistent naming prevents confusion and makes files searchable.
  Adapt these rules to your team's preferences.
-->

**Format:** `[Subject]_[Description]_v[Version].[ext]`

**Examples:**
- `Acme_Migration_Plan_v1.0.md`
- `DRAFT_Workflow_Onboarding_v0.1.md`

**Version Rules:**
- Major changes: v1.0 → v2.0
- Minor updates: v1.0 → v1.1
- Include "DRAFT" prefix until stakeholder-confirmed
- Include "Last Updated: YYYY-MM-DD" in every document

**Archiving:**
- Prefix outdated files with `NLV_` (No Longer Valid)
- After processing a file, move to `Processed/`
- For files archived without processing, move to `Archive/`
- NEVER delete — maintain audit trail

---

## External Tool Integration

<!--
  Only relevant if you're on the Airtable path (Chapter 07).
  Delete this whole section if you're staying markdown-only.
-->

**Backend:** [Airtable / Linear / Notion / etc.]
**MCP Server:** [Path to MCP, e.g., ../mcp-airtable/dist/index.js]
**Portal:** [Softr / Retool / Glide / Stacker / None]

### Writers

| Source | Writes via | `Last_Modified_Source` value |
|--------|-----------|------------------------------|
| Claude / you | The MCP server | `Claude` |
| Client / team | The portal (e.g., Softr) | `Softr` |
| Other | Manual edit in Airtable directly | `Other` |

### Session Startup

<!--
  Reference your session-start skill if you have one.
-->

Use the `/session-start` skill for session initialization, or manually call:
1. `airtable_get_project_summary` — open vs. complete tasks, recent decisions, blockers
2. `airtable_get_pending_items` — records modified by the portal/team since last review (where `Last_Modified_Source != Claude`)
3. `airtable_get_recent_changes` — records modified in the last N days

When pending items appear, read them carefully — they're human edits Claude hasn't seen yet.

---

## Key IDs

<!--
  If your external tool uses record IDs, store frequently-referenced ones here
  so the assistant doesn't have to look them up every time.
-->

| Entity | ID |
|--------|-----|
| **Project:** [Project Name] | `[record_id]` |
| **Company:** [Company Name] | `[record_id]` |
| **User:** [Your Name] | `[record_id]` |

---

## Tracking Tables

<!--
  List your tracking files and their ID prefix conventions.
  This is the Rosetta Stone for cross-referencing.
-->

| File | Purpose | ID Prefix |
|------|---------|-----------|
| ActionItems.md | Tasks with owners | AI-XXX (parent), TK-XXX (sub-task) |
| DecisionLog.md | Decisions with rationale | DEC-XXX |
| ParkingLot.md | Open questions | PL-XXX |
| ScopeCreep.md | Scope changes | SC-XXX |
| MeetingLog.md | Meeting attendance | MTG-XXX |
| Milestones.md *(optional)* | Phase milestones | MS-XXX |
| Project_Updates.md *(optional)* | Weekly status summaries | PU-XXX |
| Invoices.md *(optional)* | Invoice tracking | INV-XXX |

---

## Working Principles

<!--
  3-7 principles that guide decision-making on this project.
  These help the assistant make better suggestions without asking.
-->

1. **[Principle 1]:** [Brief explanation]
2. **[Principle 2]:** [Brief explanation]
3. **[Principle 3]:** [Brief explanation]

---

## Session Type Guidelines

<!--
  Tell the assistant which reference docs to load based on the type of work.
  This prevents unnecessary context loading for simple tasks.
-->

Load reference docs based on work type:

- **Quick tasks:** Core CLAUDE.md only
- **Strategic planning:** + Strategic Context + Tech Stack
- **Personnel questions:** + Personnel Directory
- **Creating deliverables:** + Standards Guide

---

## Need More Context?

If you need additional context beyond what's in CLAUDE.md, use the Read tool to load relevant reference files from `.claude/reference/`.
