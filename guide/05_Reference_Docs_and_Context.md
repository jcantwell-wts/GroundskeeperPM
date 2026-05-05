# Reference Docs and Context

Reference documents are the "spokes" in the hub-and-spoke model. They contain detailed information that's loaded on demand — not every session, only when the task requires it.

---

## What Belongs in a Reference Doc?

Information that is:
- **Detailed** — too long for CLAUDE.md (more than 10-15 lines)
- **Specialized** — only relevant to certain types of tasks
- **Relatively stable** — doesn't change every session
- **Frequently needed when relevant** — important enough to document, not obscure trivia

**Template:** [Reference_Doc_Template.md](../templates/Reference_Doc_Template.md)

---

## Common Reference Doc Types

### Personnel Directory

**When to load:** Personnel questions, org structure, "who owns this?"

**Contents:**
- Team members with roles, responsibilities, and reporting lines
- Contact info or communication preferences
- Decision authority (who can approve what)
- Relevant context (e.g., "new to role as of January", "leaving in March")

**Example structure:**
```markdown
## Leadership
| Name | Title | Responsibilities | Notes |
|------|-------|-----------------|-------|
| Marcus Webb | CEO | Final budget authority | Prefers async updates |

## Technical Team
| Name | Title | Focus Area | Availability |
|------|-------|-----------|--------------|
| Sarah Chen | Tech Lead | Migration, integrations | Full-time |
```

**Tip:** Include information that affects how you work with each person, not just their title. "Prefers async updates" or "20 hours/week, Tuesday-Thursday" changes how you plan.

---

### Technology Stack

**When to load:** Vendor evaluation, tech stack questions, integration work

**Contents:**
- Current tools and vendors with contract details
- Integration points between systems
- Known pain points and planned changes
- Cost information for consolidation analysis

**Example structure:**
```markdown
## Core Systems
| Tool | Purpose | Users | Annual Cost | Contract Renewal |
|------|---------|-------|-------------|-----------------|
| HubSpot Pro | CRM | 12 | $9,600 | Jan 2027 |

## Integration Map
HubSpot → Billing System (manual, targeted for automation)
HubSpot → Email Platform (native integration, working)
```

---

### Strategic Context

**When to load:** Strategic planning, business context, roadmap decisions

**Contents:**
- Business model and competitive position
- Growth strategy and constraints
- Regulatory environment
- Key initiatives beyond your engagement

**Why this is valuable:** Your assistant makes better suggestions when it understands business context. "Migrate CRM" gets different recommendations depending on whether the company is in growth mode, cost-cutting mode, or preparing for acquisition.

---

### Client Profile / Bio

**When to load:** Onboarding, client context, discovery work, proposal drafting

**Contents:**
- Company overview, size, structure
- Key business lines and services
- Regulatory context (industry-specific filings, compliance requirements)
- Key stakeholders and their roles
- Discovery notes and initial impressions

**Why this is valuable:** For consulting engagements, understanding the client deeply changes the quality of every recommendation. A client profile built from multiple sources gives your assistant context that no single document provides.

**Sources to generate from:**
- Regulatory filings (e.g., Form ADV for advisory firms, 10-K for public companies)
- Company website and public materials
- Initial discovery call transcripts
- Client-provided documentation
- Industry databases

**Tip:** Your assistant can help generate this. Feed it the raw sources (regulatory filing PDF, discovery transcript, company website) and ask it to synthesize a structured client profile. Review and correct, then save as a reference doc.

---

### Engagement Contract / SOW

**When to load:** Scope questions, scope creep evaluation, pricing discussions, deliverable planning

**Contents:**
- Scope summary (what's included, what's excluded)
- Deliverables and timeline commitments
- Pricing structure and billing terms
- Termination and change order provisions
- Key contractual obligations

**Why this is a reference doc:** The contract defines your engagement boundaries. Scope creep tracking (ScopeCreep.md) is meaningless without a clear baseline. Having the contract terms accessible means your assistant can help evaluate whether a request falls inside or outside scope.

**Tip:** You don't need to store the full legal contract as a reference doc. Extract the operationally relevant sections — scope, deliverables, exclusions, pricing — into a structured summary. Keep the original contract in SharedDocs or a secure location.

---

### Standards Guide

**When to load:** Creating deliverables, vendor evaluation, quality reviews

**Contents:**
- Deliverable formats and templates
- Quality criteria for different document types
- Vendor evaluation frameworks
- Naming conventions beyond what's in CLAUDE.md

---

### Field Reference (External Tool)

**When to load:** Working with external tool sync, troubleshooting mapping issues

**Contents:**
- Field mappings between local markdown and external tool
- Valid values for dropdown/status fields
- ID conventions and sync rules
- Known quirks or workarounds

**Only create this** if you use bidirectional sync with an external tool.

---

## Where Reference Docs Live

```
.claude/
├── reference/
│   ├── Acme_Client_Profile.md
│   ├── Acme_Contract_Summary.md
│   ├── Acme_Personnel.md
│   ├── Acme_Tech_Stack.md
│   ├── Acme_Strategic_Context.md
│   └── Acme_Standards.md
├── skills/
└── processes/
```

All reference docs go in `.claude/reference/`. The `.claude/` directory is Claude Code's configuration directory — it's a natural home for assistant-specific resources.

---

## Registering Reference Docs

Every reference doc must be registered in CLAUDE.md's reference table:

```markdown
## Reference Documents (Load As Needed)

| Reference File | Load When Needed For |
|----------------|---------------------|
| .claude/reference/Personnel.md | Personnel questions, org structure |
| .claude/reference/Tech_Stack.md | Vendor evaluation, integrations |
```

The "Load When Needed For" column is the trigger condition. Be specific:

| Vague (bad) | Specific (good) |
|-------------|-----------------|
| "General reference" | "Personnel questions, org structure, who owns what" |
| "Technical stuff" | "Vendor evaluation, tech stack questions, integration planning" |
| "Background" | "Strategic planning, business context, roadmap decisions" |

---

## When to Split Out of CLAUDE.md

Use this decision tree:

1. **Is this section longer than 15 lines?** → Extract it
2. **Is this section only relevant to 1 in 5 tasks?** → Extract it
3. **Does this section change rarely (monthly or less)?** → Extract it
4. **Would removing this section break most sessions?** → Keep it in CLAUDE.md

CLAUDE.md should contain only what's needed for *any* session. Reference docs contain what's needed for *specific* sessions.

---

## Layered Loading in Practice

A typical session loads context in layers:

```
Layer 1: CLAUDE.md (always loaded, ~150 lines)
    "User asks about vendor consolidation"

Layer 2: Assistant loads Tech_Stack.md (~100 lines)
    "Sees integration map and cost data"

Layer 3: Assistant loads Strategic_Context.md (~80 lines)
    "Understands growth strategy affects vendor choice"

Total context used: ~330 lines (not 500+ if everything was in CLAUDE.md)
```

The assistant decides what to load based on the reference table triggers. You can also explicitly tell it: "Load the personnel directory — I need to figure out who owns this process."

---

## Maintaining Reference Docs

Reference docs need periodic review:

- **Personnel:** Update when team changes happen (new hires, departures, role changes)
- **Tech Stack:** Update when tools are added, removed, or contracts renewed
- **Strategic Context:** Update quarterly or when major business events occur
- **Standards:** Update when you establish new conventions

Include a "Last Updated" date in every reference doc. This helps both you and the assistant gauge freshness.

---

Next: [06 - Skills and Processes](06_Skills_and_Processes.md)
