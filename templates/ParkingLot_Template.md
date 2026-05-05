# [Project Name] - Parking Lot

**Last Updated:** [YYYY-MM-DD]
**Purpose:** Open questions, items needing clarification, and future considerations

**Related Documents:**
- [Master_Project_Doc.md](Master_Project_Doc.md) - Primary project document
- [ActionItems.md](ActionItems.md) - Action items with owners
- [DecisionLog.md](DecisionLog.md) - Decisions made

---

## How to Use This Document

Items here are:
- Questions that need answers from stakeholders
- Topics deferred for later discussion
- Ideas/considerations not yet prioritized
- Items awaiting more information

**Status Values:**
- `Open` - Awaiting input or discussion
- `Awaiting Info` - Blocked on information from a stakeholder
- `Future` - Idea parked for a later phase
- `Closed` - Resolved or no longer relevant

**Category** (optional, for grouping): customize to your engagement — e.g., `Technology`, `Process`, `Strategy`, `Team`, `Compliance`.

When an item is resolved:
- Set **Resolved_Date** and fill in **Resolution** (e.g., "Became DEC-015", "Became AI-042", "No longer relevant — feature removed")
- If it became a decision, also set **Related_Decision** to the DEC-XXX ID
- Move the row from Open Items to Resolved Items
- Don't delete — keep the trail followable

---

> **Note:** All names, dollar figures, dates, and tool references in the examples below are fictional and used purely to illustrate the format. Adapt the structure to your engagement.

## Open Items

### Platform Migration

| ID | Item | Context | Category | Status | Added_Date | Related_Decision |
|----|------|---------|----------|--------|------------|------------------|
| PL-001 | Custom field limits on HubSpot Professional plan | HubSpot Pro allows 1,000 custom properties. Current legacy CRM uses ~340 custom fields, but unclear how many are actively used. Need audit before migration to avoid hitting limits post-go-live. | Technology | Open | 2026-01-18 | — |
| PL-002 | Client onboarding process undocumented | Lisa's discovery work (AI-004) is revealing the process is far more complex than originally scoped. May need dedicated documentation sprint. 3 team members each described a different "standard" process. | Process | Open | 2026-01-25 | — |

### Future Considerations

| ID | Item | Context | Category | Status | Added_Date | Related_Decision |
|----|------|---------|----------|--------|------------|------------------|
| PL-003 | AI-powered client communication drafting | Marcus mentioned interest in AI tools for drafting client emails. Deferred until CRM migration complete. Regulatory review required before any AI touches client comms. | Strategy | Future | 2026-01-20 | — |

---

## Resolved Items

| ID | Item | Resolution | Resolved_Date | Related_Decision |
|----|------|------------|---------------|------------------|
| PL-000 | Example: Which CRM to use? | Became DEC-001 — selected HubSpot Professional | 2026-01-15 | [DEC-001](DecisionLog.md) |

<!--
  TIPS:
  - Use "Open", "Awaiting Info", "Future", or "Closed" for status
  - Context should be rich enough for someone to understand the question
    without reading the full conversation history
  - Cross-reference related items in other tracking files
  - Review this list weekly — stale items should be closed or escalated
  - Category column is optional — drop it if you don't need grouping
  - Related_Decision links open questions to their downstream decision
-->
