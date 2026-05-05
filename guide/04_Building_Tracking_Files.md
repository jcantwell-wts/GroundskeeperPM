# Building Tracking Files

This chapter covers the five tracking files and the Master Project Document — the structured markdown "database" that powers your project management system.

---

## The Five Tracking Files

| File | Tracks | ID Prefix | Key Question It Answers |
|------|--------|-----------|------------------------|
| ActionItems.md | Tasks with owners | AI-XXX (parent), TK-XXX (sub-task) | "What needs to be done and by whom?" |
| DecisionLog.md | Decisions with rationale | DEC-XXX | "What was decided and why?" |
| ParkingLot.md | Open questions | PL-XXX | "What's unresolved?" |
| ScopeCreep.md | Scope changes | SC-XXX | "What wasn't in the original plan?" |
| MeetingLog.md | Meeting attendance | MTG-XXX | "Who showed up and what happened?" |

Plus the **Master Project Document** — the comprehensive context document that ties everything together.

**Optional tracking files** add coverage for milestone planning, weekly client updates, and billing — see [Optional Tracking Files](#optional-tracking-files) below.

---

## Anatomy of a Tracking File

Every tracking file follows the same structure:

```markdown
# [Project] - [Document Type]

**Last Updated:** YYYY-MM-DD
**Purpose:** [One sentence]

**Related Documents:**
- [Links to other tracking files]

---

## How to Use This Document

[Status values, conventions, cross-references, resolution rules]

---

## Active Items

[Tables or entries for current items]

---

## Completed / Resolved Items

[Archived items with resolution dates]
```

### The "How to Use" Section

This is the most important part of each file. It teaches both humans and AI assistants:

- **What the status values mean** (TODO, IN PROGRESS, BLOCKED, COMPLETE)
- **How to update items** (what triggers a status change)
- **Where resolved items go** (Completed section, another file, or both)
- **How to cross-reference** (link to DEC-XXX, AI-XXX, etc.)

Without this section, your assistant will guess at conventions — and guess differently each session.

---

## File-by-File Guide

### ActionItems.md

**Template:** [ActionItems_Template.md](../templates/ActionItems_Template.md)

The workhorse file. Every task, to-do, and follow-up goes here.

**Required columns:** ID, Action, Owner, Priority, Status, Deadline, Category, Notes

**Best practices:**
- Group items by initiative or theme (e.g., "Platform Migration", "Process Documentation")
- Include context headers above each group linking to related decisions
- Owner should be a specific person, not "team" or "everyone"
- Notes column is where cross-references live: "See [DEC-015], [PL-023]"
- Move completed items to the Completed section with the completion date

**Statuses:** TODO → IN PROGRESS → IN REVIEW → COMPLETE (or BLOCKED for items waiting on dependencies). `IN REVIEW` is for work that's done but awaiting validation or approval — useful when a deliverable needs a stakeholder sign-off before it can be marked complete.

**Priority scale:** P1 (Critical/Immediate) through P4 (Low/When time permits). Define what each level means in your "How to Use" section.

**Category** is optional — a single-select label (e.g., `Migration`, `Documentation`, `Compliance`) for grouping. Drop the column if you don't need it.

**Sub-tasks:** when a parent action item decomposes into smaller pieces, use the `TK-` prefix for sub-tasks (e.g., `TK-001` rolls up under `AI-042`). Reference the parent ID in the sub-task's Notes column. This keeps action item IDs reserved for items that have meaningful standalone status while still capturing the full work breakdown.

---

### DecisionLog.md

**Template:** [DecisionLog_Template.md](../templates/DecisionLog_Template.md)

The institutional memory file. Captures not just *what* was decided but *why*.

**Required fields per entry:** Date, Topic, Decision, Rationale, Personnel, Impact, Status, Superseded_By

**Best practices:**
- Use narrative format, not just bullet points — future readers need context
- Document what was **rejected** and why, not just what was chosen
- Note who had **decision authority** vs. who provided input
- When a decision is revisited, don't edit the original — create a new entry, set the old one's status to `Superseded`, and fill in its `Superseded_By` field with the new DEC-XXX ID
- Cross-reference related action items, parking lot items, and scope changes

**Statuses:** Active / Superseded / Under Review

**Why narrative matters:** "Selected HubSpot" is useless in 3 months. "Selected HubSpot over Salesforce (3x cost) and Zoho (missing compliance reporting), with weighted scoring by 3 team members over 3 weeks" is invaluable.

---

### ParkingLot.md

**Template:** [ParkingLot_Template.md](../templates/ParkingLot_Template.md)

The "not yet" file. Questions, deferred topics, and ideas that don't have a home yet.

**Required columns:** ID, Item, Context, Category, Status, Added_Date, Resolution, Resolved_Date, Related_Decision

**Best practices:**
- Context should be rich enough for someone to understand the question without reading the full conversation history
- Use statuses: Open, Awaiting Info, Future, Closed
- When resolved, fill in `Resolution` ("Became DEC-015", "Became AI-042", "No longer relevant — feature removed"), set `Resolved_Date`, and link `Related_Decision` if applicable
- Review weekly — stale items should be closed or escalated
- "Future" items are ideas for later, not forgotten items

**Category** is optional — useful for grouping by theme (e.g., `Technology`, `Process`, `Strategy`, `Team`). Drop the column if you don't need it.

**Resolution flow:**
- Became a decision → set `Resolution = "Became DEC-XXX"`, `Related_Decision = DEC-XXX`, move row to Resolved Items
- Became an action → set `Resolution = "Became AI-XXX"`, move row to Resolved Items
- No longer relevant → set `Resolution = "Closed: [explanation]"`, move row to Resolved Items

---

### ScopeCreep.md

**Template:** [ScopeCreep_Template.md](../templates/ScopeCreep_Template.md)

The accountability file. Tracks work that falls outside the original engagement scope.

**Prerequisites — you need two baselines:**
1. **The engagement contract / SOW** — defines the legal boundaries of what you're committed to deliver
2. **A project plan** — defines the agreed approach, timeline, phases, and deliverables in detail

Without both, "scope creep" is subjective. The contract tells you what's in/out contractually. The project plan tells you what was agreed operationally. A request can be within the contract but outside the plan (e.g., "we agreed to CRM migration, but not in Q1"), or outside both.

**Store your contract summary as a reference doc** (see [Chapter 05](05_Reference_Docs_and_Context.md)) and reference it from ScopeCreep.md's header.

**Required fields per entry:** Date Identified, Description, Requestor, Classification, Disposition, Client Acknowledgment, Hours/Cost

**Best practices:**
- Document scope changes **when identified**, not after the fact
- "Gray Area" is a valid classification — not everything is clearly in or out
- Always note client acknowledgment — this protects both parties
- Track hours even for absorbed work — it informs future pricing
- Reference specific contract clauses or project plan sections in your classification
- Include a "Value Exchange" section for out-of-scope items you absorb (what does each party gain?)

**Classifications:** In-Scope / Gray Area / Out of Scope

**This file is especially important for consulting engagements.** It creates a documented record of how scope evolved, which is critical for contract renewals, pricing discussions, and dispute resolution.

---

### MeetingLog.md

**Template:** [MeetingLog_Template.md](../templates/MeetingLog_Template.md)

The attendance and accountability file. Who showed up, when, and what happened.

**Required columns:** ID, Date, Meeting Type, Status, Attendees, Notes

**Best practices:**
- Always note duration (helps estimate future meeting time costs)
- Track attendance patterns — they surface engagement issues early
- Cross-reference decisions (DEC-XXX) and action items (AI-XXX) discussed
- Include late arrivals with time: "Marcus (late ~10m)"
- Organize by month with reverse chronological order

**Meeting types:** Define a standard list (Weekly Standup, Working Session, Discovery Call, Kickoff, Status Call, Ad-hoc) and stick to it.

**Why attendance tracking matters:** If a key stakeholder misses 4 meetings in a row, that's a leading indicator of project risk. The data is only useful if you capture it consistently.

---

### Master_Project_Doc.md

**Template:** [Master_Project_Doc_Template.md](../templates/Master_Project_Doc_Template.md)

The comprehensive context document. Unlike the tracking files (which are structured data), this is narrative-heavy.

**Key sections:** Executive Summary, Key Stakeholders, Project Phases, Current State Assessment, Risk Register, Key Metrics

**Best practices:**
- Update the Executive Summary as your understanding deepens
- Don't duplicate data from tracking files — cross-reference them
- The Risk Register should be reviewed bi-weekly
- If a section grows beyond ~50 lines, extract to a reference doc

**Relationship to CLAUDE.md:** Master_Project_Doc is the "deep context" document. CLAUDE.md points to it but doesn't replicate it. Your assistant loads the Master Doc when it needs full project context.

---

## Optional Tracking Files

The five files above cover the core of most engagements. These three add coverage for specific scenarios — adopt them when you need them, ignore them when you don't.

### Milestones.md (MS-XXX)

**Template:** [Milestones_Template.md](../templates/Milestones_Template.md)

Phase milestones — coarser checkpoints than action items, typically tied to deliverables, client sign-offs, or phase completions.

**When to add this file:** when your engagement has formal phases, deliverables that need client approval, or when individual ActionItems would otherwise pile up without a clear sense of macro progress.

**Required columns:** ID, Phase, Milestone, Target Date, Status, Progress, Approved By, Approved At

### Project_Updates.md (PU-XXX)

**Template:** [Project_Updates_Template.md](../templates/Project_Updates_Template.md)

Weekly (or bi-weekly) status summaries written for the client. Each entry captures wins, in-progress items, blockers, decisions logged that period, and next-week focus.

**When to add this file:** when you do regular written status reports. Pairs well with a `/weekly-status` skill (see [samples/skill_weekly_status.md](../samples/skill_weekly_status.md)) that generates updates automatically by reading the tracking files.

**Required fields per entry:** ID, Week Of, Author, Update Detail (one-line headline), Update Notes (full body)

### Invoices.md (INV-XXX)

**Template:** [Invoices_Template.md](../templates/Invoices_Template.md)

Invoice and payment tracking. Useful for cash-flow visibility, dispute resolution, and end-of-engagement billing summaries.

**When to add this file:** when you bill the client (retainer, time-and-materials, fixed-fee, or scope-creep charges). Skip it if billing happens entirely outside the engagement workflow.

**Required columns:** ID, Invoice ID, Invoiced Date, Due Date, Amount, Status, Notes

---

## The Cross-Referencing Pattern

The ID prefix system creates a web of connections:

```
ActionItems.md                    DecisionLog.md
┌─────────────────┐              ┌─────────────────┐
│ AI-001: Audit    │──────────── │ DEC-001: CRM     │
│   See DEC-001    │              │   Related: AI-001│
│   See PL-001     │              │   Related: SC-001│
└─────────────────┘              └─────────────────┘
        │                                 │
        ▼                                 ▼
ParkingLot.md                    ScopeCreep.md
┌─────────────────┐              ┌─────────────────┐
│ PL-001: Limits   │              │ SC-001: Custom   │
│   Related: AI-001│              │   See DEC-001    │
└─────────────────┘              └─────────────────┘
```

**When creating a new item:** Check if related items exist in other files and add cross-references in both directions.

**When resolving a parking lot item:** Note the resolution ID (e.g., "Became DEC-015") so the trail is followable.

---

## Standardizing Status Values

Use consistent status values across all files. Define them once in CLAUDE.md's Working Principles or in each file's "How to Use" section.

**Action Items:** TODO → IN PROGRESS → IN REVIEW → COMPLETE (or BLOCKED)
**Decisions:** Active / Superseded / Under Review
**Parking Lot:** Open / Awaiting Info / Future / Closed
**Scope Changes:** Under Discussion / Absorbed / Billed Separately / Declined
**Meetings:** Completed / Cancelled / Rescheduled / No-Show
**Milestones** *(optional file)***:** Not Started / In Progress / In Review / Approved / Complete / Blocked
**Invoices** *(optional file)***:** Draft / Sent / Paid / Overdue / Disputed / Voided

---

Next: [05 - Reference Docs and Context](05_Reference_Docs_and_Context.md)
