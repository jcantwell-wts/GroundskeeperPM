# Session Start

<!--
  SAMPLE SKILL: Session Start
  ============================
  This skill automates the beginning-of-session routine.
  Customize the steps and tool calls for your specific project and external tool.

  To install: Copy to .claude/skills/ and reference in CLAUDE.md.
  To invoke: /session-start (or whatever name you choose)
-->

Use this skill to initialize a project management session.

## Purpose

Automate the session startup routine, ensuring you have current project status, pending changes, and any conflicts before beginning work.

## When to Use

- At the start of each work session
- Before reviewing or updating external tool records
- When you need a current project status snapshot

## Process

1. **Ask the user which startup option they prefer:**

```
Would you like to run the standard session startup?

Options:
1. Full routine (recommended) - Project summary, pending items, recent changes
2. Quick check - Just pending items
3. Custom - Specify which checks to run
4. Skip - Go directly to your request
```

2. **Execute based on user selection:**

### Option 1: Full Routine

<!-- Replace these with the calls/steps that match your path -->

Run these checks (in parallel if your tool supports it):

```
Step 1: Get project summary
  - Task status breakdown (TODO, IN PROGRESS, IN REVIEW, BLOCKED, COMPLETE)
  - Milestone progress
  - Open parking-lot items
  - Active scope changes

Step 2: Review pending items
  - On the Airtable path: records edited via the portal or directly in
    Airtable since Claude last touched them (Updated_By_MCP = false)
  - On the Markdown path: recent commits / open BLOCKED items

Step 3: Recent changes
  - Items modified since last session, regardless of writer
```

<!--
  EXAMPLE: Airtable path (uses the bundled mcp-airtable MCP):
  - airtable_get_project_summary(project_id: "[YOUR_PROJECT_RECORD_ID]")
  - airtable_get_pending_items(project_id: "[YOUR_PROJECT_RECORD_ID]")
  - airtable_get_recent_changes(project_id: "[YOUR_PROJECT_RECORD_ID]")

  EXAMPLE: Markdown path (no external tool):
  - Read ActionItems.md and summarize status counts
  - Check git log for recent commits
  - Flag any BLOCKED items
  - Surface open Parking Lot items added in the last week
-->

### Option 2: Quick Check
Run only pending items.

### Option 3: Custom
Ask the user which specific checks they want.

### Option 4: Skip
Proceed directly to the user's request.

## Output

Provide a concise summary:

**Project Snapshot:**
- TODO: [count]
- IN PROGRESS: [count]
- IN REVIEW: [count]
- BLOCKED: [count]
- COMPLETE: [count]

**Pending Items:** [count]
- [Brief list of what the portal / team changed since last review]

**Attention Needed:**
- [Blocked items]
- [Overdue items]
- [Aging open parking-lot items or scope changes]

## Critical Flags

Alert the user immediately if:
- **Blocked tasks** — items waiting on dependencies
- **Overdue items** — past their deadline
- **Pending items > 10** — large batch of portal/team changes to review

## Quality Checklist

- [ ] Project summary loaded without errors
- [ ] Pending items reviewed (or confirmed at zero)
- [ ] Summary is concise and actionable
- [ ] Blocked/overdue items highlighted
