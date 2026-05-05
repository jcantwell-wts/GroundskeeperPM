# Weekly Status Report

<!--
  SAMPLE SKILL: Weekly Status Report
  ====================================
  This skill generates a weekly status report by reading your tracking files
  and summarizing progress. Customize the format, sections, and output
  location for your project.

  To install: Copy to .claude/skills/ and reference in CLAUDE.md.
  To invoke: /weekly-status (or whatever name you choose)
-->

Use this skill to generate a weekly status report from your tracking files.

## Purpose

Produce a concise weekly status report by reading current project state from ActionItems.md, DecisionLog.md, ParkingLot.md, MeetingLog.md, and ScopeCreep.md.

## When to Use

- End of each work week (or beginning of the next)
- Before stakeholder check-ins
- When a project summary is requested

## Input

- Reporting period (defaults to last 7 days)
- Audience: internal team, client, or executive (affects detail level)

## Process

### Step 1: Gather Data

Read the following files and extract items changed/added during the reporting period:

```
1. ActionItems.md
   - Items completed this week
   - Items started this week
   - Items blocked (and what they're blocked on)
   - Overdue items

2. DecisionLog.md
   - Decisions made this week
   - Decisions under review

3. MeetingLog.md
   - Meetings held this week
   - Attendance patterns
   - Key outcomes per meeting

4. ParkingLot.md
   - New questions raised
   - Questions resolved
   - Items needing escalation

5. ScopeCreep.md
   - New scope changes identified
   - Scope changes resolved
```

### Step 2: Analyze

- Calculate completion rate (items completed / items planned)
- Identify risks (blocked items, overdue items, attendance gaps)
- Note velocity trends if enough historical data exists
- Flag items that need stakeholder attention

### Step 3: Generate Report

Write to: `SharedDocs/Weekly_Status_[YYYY-MM-DD].md`

<!--
  Alternative output locations:
  - Paste into a Slack message or email
  - Push to your external tool (Linear update, Notion page)
  - Save to a shared Google Doc
-->

## Output Format

```markdown
# Weekly Status Report: [Project Name]

**Period:** [Start Date] — [End Date]
**Prepared by:** [Your Name]
**Date:** [Today]

---

## Summary

[2-3 sentence overview: what happened this week, what's on track, what needs attention]

---

## Progress

### Completed This Week
| ID | Item | Owner | Completed |
|----|------|-------|-----------|
| AI-XXX | [Description] | [Name] | [Date] |

### In Progress
| ID | Item | Owner | Status | Notes |
|----|------|-------|--------|-------|
| AI-XXX | [Description] | [Name] | On Track / At Risk | [Context] |

### Blocked
| ID | Item | Blocked On | Since | Impact |
|----|------|-----------|-------|--------|
| AI-XXX | [Description] | [What's blocking] | [Date] | [What this delays] |

---

## Decisions Made

| ID | Decision | Impact |
|----|----------|--------|
| DEC-XXX | [Brief description] | [What it affects] |

---

## Meetings

| Date | Type | Key Outcome |
|------|------|-------------|
| [Date] | [Type] | [One-line outcome] |

---

## Risks & Attention Needed

- [Risk or issue requiring stakeholder input]
- [Overdue item with context]
- [Blocked item needing escalation]

---

## Next Week Focus

1. [Top priority for next week]
2. [Second priority]
3. [Third priority]

---

## Metrics

| Metric | This Week | Last Week | Trend |
|--------|-----------|-----------|-------|
| Items completed | [N] | [N] | ↑ / ↓ / → |
| Items added | [N] | [N] | ↑ / ↓ / → |
| Open blockers | [N] | [N] | ↑ / ↓ / → |
| Open parking lot items | [N] | [N] | ↑ / ↓ / → |
```

## Audience Variants

**Internal team:** Full detail, include all sections.

**Client:** Remove internal-only items, soften "risk" language, focus on outcomes and next steps.

**Executive:** Summary + Risks + Next Week only. One page maximum.

## Quality Checklist

- [ ] All data sourced from current tracking files (not memory or assumptions)
- [ ] Completed items verified against ActionItems.md
- [ ] Blocked items include what they're blocked on and impact
- [ ] Risks are actionable (not just "things might go wrong")
- [ ] Next week priorities are specific and achievable
- [ ] Metrics calculated from actual data
- [ ] Appropriate for the target audience
- [ ] No client-sensitive information in wrong audience version
