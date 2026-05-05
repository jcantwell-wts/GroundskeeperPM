# [Project Name] - Action Items

**Last Updated:** [YYYY-MM-DD]
**Purpose:** Track all action items extracted from meetings and working sessions

**Related Documents:**
- [Master_Project_Doc.md](Master_Project_Doc.md) - Primary project document
- [ParkingLot.md](ParkingLot.md) - Open questions and considerations
- [DecisionLog.md](DecisionLog.md) - Decisions made

---

## How to Use This Document

- New action items extracted from transcripts/notes go here
- Update status as work progresses
- When complete, move to Completed section with date
- Link to relevant decisions in DecisionLog where applicable

**Status Values:**
- `TODO` - Not started
- `IN PROGRESS` - Currently being worked on
- `IN REVIEW` - Work complete, awaiting validation or approval
- `BLOCKED` - Waiting on dependency
- `COMPLETE` - Done and accepted

**Priority:**
- `P1` - Critical / Immediate
- `P2` - High / This week
- `P3` - Medium / This month
- `P4` - Low / When time permits

**Category** (optional): a single-select label for grouping — e.g., `Migration`, `Documentation`, `Discovery`, `Compliance`. Customize to your engagement.

**Sub-tasks:** for parent items that decompose into smaller work, use the `TK-` prefix (e.g., `TK-001` rolls up under `AI-042`). Document the parent ID in the sub-task's Notes column.

---

> **Note:** All names, dollar figures, dates, and tool references in the examples below are fictional and used purely to illustrate the format. Adapt the structure to your engagement.

## Active Action Items

### Platform Migration

**Context:** Migrating from legacy CRM to new platform. See [DEC-001](DecisionLog.md) and [SC-001](ScopeCreep.md).

| ID | Action | Owner | Priority | Status | Deadline | Category | Notes |
|----|--------|-------|----------|--------|----------|----------|-------|
| AI-001 | Complete data audit of legacy CRM records | Sarah Chen | P1 | IN PROGRESS | 2026-02-15 | Migration | 12,000 client records. ~3,000 flagged as potential duplicates. |
| AI-002 | Define field mapping for CRM migration | Marcus Webb | P1 | TODO | 2026-02-20 | Migration | Blocked until AI-001 completes. Custom fields need review with compliance. |
| AI-003 | Set up staging environment for migration testing | Sarah Chen | P2 | COMPLETE | 2026-02-01 | Migration | ✅ Staging ready. Credentials in shared vault. See [DEC-003](DecisionLog.md). |

### Process Documentation

| ID | Action | Owner | Priority | Status | Deadline | Category | Notes |
|----|--------|-------|----------|--------|----------|----------|-------|
| AI-004 | Document client onboarding workflow | Lisa Park | P2 | IN PROGRESS | 2026-03-01 | Documentation | Shadowing team for 2 weeks. Current process undocumented. See [PL-002](ParkingLot.md). |
| TK-001 | Map "standard" onboarding flow variant A | Lisa Park | P3 | IN PROGRESS | 2026-02-22 | Documentation | Sub-task of AI-004. Sales-led onboarding path. |
| TK-002 | Map "standard" onboarding flow variant B | Lisa Park | P3 | TODO | 2026-02-26 | Documentation | Sub-task of AI-004. Self-serve path. |
| AI-005 | Review and approve onboarding SOP draft | Marcus Webb | P3 | TODO | 2026-03-15 | Documentation | Waiting on AI-004. Compliance review required before publishing. |

---

## Completed Action Items

| ID | Action | Owner | Completed | Notes |
|----|--------|-------|-----------|-------|
| AI-003 | Set up staging environment for migration testing | Sarah Chen | 2026-02-01 | Staging environment provisioned and validated. |

<!--
  TIPS:
  - Keep the Active section organized by theme/initiative
  - Move completed items to the Completed section with date
  - Use cross-references (DEC-XXX, PL-XXX, SC-XXX) liberally
  - If an item is BLOCKED, note what it's blocked on
  - Sequential AI-XXX numbering — don't skip or reuse IDs
  - Sub-tasks use TK-XXX numbering, parent tracked in Notes
  - Category column is optional — drop it if you don't need grouping
-->
