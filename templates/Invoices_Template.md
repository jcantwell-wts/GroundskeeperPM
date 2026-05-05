# [Project Name] - Invoices

**Last Updated:** [YYYY-MM-DD]
**Purpose:** Track invoices issued, payment status, and engagement billing history

**Related Documents:**
- [Master_Project_Doc.md](Master_Project_Doc.md) - Engagement context
- [ScopeCreep.md](ScopeCreep.md) - Out-of-scope work that may bill separately

---

## How to Use This Document

Track every invoice you issue against the engagement. Use this for cash-flow tracking, dispute resolution, and end-of-engagement billing summaries.

**Status Values:**
- `Draft` - Not yet sent
- `Sent` - Issued to client, awaiting payment
- `Paid` - Payment received
- `Overdue` - Past due date, payment outstanding
- `Disputed` - Client has raised a question or objection
- `Voided` - Cancelled or replaced by another invoice

**Notes column:** include payment method, ACH/wire confirmations, related deliverables, or scope-creep references.

This file is especially useful when sub-contracting, billing scope creep separately, or running multi-phase engagements with milestone-tied invoices.

---

> **Note:** All names, dollar figures, dates, and invoice IDs in the examples below are fictional and used purely to illustrate the format. Adapt the structure to your engagement.

## Active Invoices

| ID | Invoice ID | Invoiced Date | Due Date | Amount | Status | Notes |
|----|------------|---------------|----------|--------|--------|-------|
| INV-003 | 2026-003 | 2026-02-01 | 2026-02-15 | $12,000 | Sent | Feb retainer. ACH expected by due date. |
| INV-002 | 2026-002 | 2026-01-15 | 2026-01-31 | $5,000 | Paid | Migration kickoff — paid 2026-01-28 via ACH. |

---

## Completed / Paid Invoices

| ID | Invoice ID | Invoiced Date | Paid Date | Amount | Notes |
|----|------------|---------------|-----------|--------|-------|
| INV-001 | 2026-001 | 2026-01-01 | 2026-01-12 | $12,000 | Jan retainer. |

<!--
  TIPS:
  - "ID" is your internal sequential ID; "Invoice ID" is what appears on
    the invoice document itself (often year-prefixed)
  - Cross-reference SC-XXX in Notes for invoices that bill scope creep
  - When an invoice goes overdue, log a follow-up action item (AI-XXX)
  - Keep payment confirmation references (ACH/check #/wire ref) in Notes
    for audit purposes
-->
