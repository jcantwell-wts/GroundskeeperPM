# [Project Name] - Decision Log

**Last Updated:** [YYYY-MM-DD]

This document tracks all major decisions made during the engagement. Decisions may be superseded by later entries — always reference the most recent entry for a given topic.

---

## How to Use This Document

Each decision entry should include:
- **Date:** When the decision was made
- **Topic:** Brief description of the decision area
- **Decision:** What was decided
- **Rationale:** Why this decision was made
- **Personnel:** Who was involved in making the decision
- **Impact:** Implications for the project
- **Status:** Active / Superseded / Under Review
- **Superseded_By:** If this decision was later replaced, the DEC-XXX ID of the replacement (and the new decision's `Rationale` references this old entry).

When a decision is superseded:
- Update the old entry's status to `Superseded` and fill in **Superseded_By** with the new DEC-XXX ID
- Reference the old entry in the new decision's rationale
- Don't delete the old entry — it's valuable context

---

> **Note:** All names, dollar figures, dates, and tool references in the examples below are fictional and used purely to illustrate the format. Adapt the structure to your engagement.

## Decision Log

### DEC-001: CRM Platform Selection
**Date:** January 15, 2026
**Topic:** Replace legacy CRM with modern platform
**Decision:** Migrate from legacy CRM to HubSpot Professional. Rejected Salesforce (cost), Zoho (feature gaps), and keeping current system (technical debt).
**Rationale:** HubSpot offers the best balance of cost ($800/mo for 5 seats), integration ecosystem (native connections to 4 of our 6 core tools), and onboarding support (dedicated CSM included). The team evaluated 4 options over 3 weeks with weighted scoring. Salesforce scored highest on features but 3x the cost; Zoho lacked the reporting depth compliance requires.
**Personnel:** Marcus Webb (decision maker), Sarah Chen (technical evaluation), Lisa Park (user experience review)
**Impact:** 3-month migration timeline. All client-facing workflows need updating. Training plan required for 12 team members. Budget: $9,600/year + $5,000 migration cost.
**Related:** AI-001, AI-002, AI-003, SC-001
**Status:** Active
**Superseded_By:** —

---

### DEC-002: Data Retention Policy for Migration
**Date:** January 22, 2026
**Topic:** How to handle inactive client records during CRM migration
**Decision:** Migrate all records from the last 7 years. Archive (not delete) records older than 7 years to cold storage. Maintain cross-reference index for archived records.
**Rationale:** Regulatory requirement mandates 7-year retention. Marcus initially proposed 5 years but compliance flagged the gap. Cold storage reduces per-record cost from $0.02/month to $0.001/month for ~4,000 archived records.
**Personnel:** Marcus Webb, compliance team (reviewed), Sarah Chen (implementation)
**Impact:** Reduces active record count from 12,000 to ~8,000 — simplifies migration and ongoing costs. Archive must remain searchable for audit requests.
**Related:** AI-001, PL-003
**Status:** Active
**Superseded_By:** —

---

<!--
  TIPS:
  - Use narrative format, not just bullet points — future readers need context
  - Include what was rejected and why, not just what was chosen
  - Always note who had decision authority vs. who provided input
  - Cross-reference related action items, parking lot items, and scope changes
  - "Under Review" status means the decision is being reconsidered
  - Never delete a superseded decision — update its status and link forward
-->
