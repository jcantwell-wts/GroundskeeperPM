# Operating the System

You've set up the structure, written CLAUDE.md, created tracking files, and optionally connected an external tool. This chapter covers the day-to-day workflows that keep the system running.

---

## Daily Workflow

### Session Start

Every session should begin with orientation:

1. **Claude Code loads CLAUDE.md** automatically
2. **Run `/session-start`** (or your equivalent skill) to check project status
3. **Review any flags** — conflicts, blocked items, overdue tasks
4. **State your goal** for this session

This takes 30-60 seconds and prevents working with stale context.

### During the Session

- **After meetings:** Run `/process-transcript` to extract structured data
- **When decisions are made:** Add to DecisionLog.md immediately, don't batch
- **When new tasks emerge:** Add to ActionItems.md with proper ID and cross-references
- **When questions arise:** Add to ParkingLot.md rather than losing them

### Session End

- **Commit your changes** — every session should end with a git commit
- **Quick status check** — any new blocked items? Any items completed?
- **Optional:** Run `/weekly-status` on Fridays

---

## Weekly Workflow

### Monday: Orientation

- Run full session startup
- Review all BLOCKED items — has anything unblocked over the weekend?
- Check ParkingLot.md for items that need escalation
- Review the week's meeting schedule against MeetingLog.md

### Friday: Wrap-Up

- Run `/weekly-status` to generate the week's report
- Review ActionItems.md — update any items whose status changed but wasn't captured
- Archive completed items to the Completed section
- Commit all changes

### Bi-Weekly: System Maintenance

- Review CLAUDE.md — is everything still accurate?
- Check reference docs for staleness (review "Last Updated" dates)
- Clean up ParkingLot.md — close stale items, escalate stuck ones
- Review MeetingLog.md for attendance patterns

---

## Transcript Processing Pipeline

Meeting transcripts are a primary input to the system. Here's the full pipeline:

```
1. Meeting happens → recording tool captures it
2. Export transcript → save to Transcripts/
3. Run /process-transcript
4. Skill extracts → decisions, action items, questions
5. Tracking files updated → ActionItems.md, DecisionLog.md, ParkingLot.md, MeetingLog.md
6. Source transcript → moved to Transcripts/Processed/
7. If using external tool → sync new items
8. Commit all changes
```

**Batch processing:** If you have multiple transcripts to process, handle them chronologically. Earlier meetings may contain context needed for later ones.

**Background agents:** For large transcripts, consider running processing in the background so you can work on other tasks simultaneously.

---

## Common Failure Modes (and Fixes)

### "CLAUDE.md is too long"

**Symptom:** Context window fills up before useful work starts. Assistant seems to forget things from the conversation.

**Fix:** Extract sections into reference docs. Target under 200 lines. If your CLAUDE.md is over 300 lines, you have at least 2 sections that should be reference docs.

---

### "IDs are out of sync"

**Symptom:** AI-047 exists in ActionItems.md but AI-045 and AI-046 are missing. Or the same ID is used for two different items.

**Fix:**
- Always check the highest existing ID before creating new ones
- If using an external tool, use `get_next_id` type functions
- Never manually assign IDs — let the system (or your assistant) do it sequentially
- If IDs got jumbled, do a one-time reconciliation and document it

---

### "Tracking files diverge from external tool"

**Symptom:** ActionItems.md says AI-042 is "TODO" but Airtable says "In Progress."

**Fix:**
- Run conflict detection (part of session startup)
- Establish which source wins (recommendation: local markdown)
- Investigate why the drift occurred — was someone updating both sides?
- If frequent, improve your sync mechanism or reduce to one-way sync

---

### "No one reads the tracking files"

**Symptom:** You're maintaining the system but stakeholders don't reference it.

**Fix:**
- Use the weekly status skill to generate stakeholder-friendly reports
- Push summaries to where people already look (Slack, email, external tool dashboards)
- Keep the weekly status report short — one page maximum for executives
- Ask stakeholders what format they want and adapt

---

### "Too many parking lot items"

**Symptom:** ParkingLot.md has 50+ items, most unresolved for weeks.

**Fix:**
- Weekly review: close stale items with a note ("No longer relevant — feature removed")
- Escalate items that have been open > 2 weeks
- Convert "Future" items to a separate section so they don't clutter active items
- Ask: "If we never answered this question, what would break?" If nothing → close it

---

### "Skills produce inconsistent output"

**Symptom:** The transcript processing skill formats things differently each time.

**Fix:**
- Add more explicit output format examples to the skill
- Include a quality checklist and ensure the assistant runs through it
- If the assistant deviates, add a "Do NOT" section: "Do NOT summarize decisions as bullet points — use the table format shown above"

---

## Evolving the System

The system should evolve as your project matures:

### Month 1: Foundation
- CLAUDE.md, ActionItems.md, DecisionLog.md
- Basic meeting logging
- Git commits after every session

### Month 2: Expansion
- ParkingLot.md, ScopeCreep.md, MeetingLog.md
- First reference docs extracted from CLAUDE.md
- First skill (session start or transcript processing)

### Month 3+: Optimization
- External tool integration (if needed)
- Additional skills based on repetitive workflows
- Refined cross-referencing patterns
- Weekly status automation

**Don't add everything at once.** Each new file or skill is maintenance overhead. Add them when the pain of *not* having them exceeds the cost of maintaining them.

---

## Memory Files

Claude Code has a persistent memory system (`.claude/projects/.../memory/`). Use it for:

- **User preferences** — how the user likes to work
- **Feedback** — corrections that should persist across sessions
- **Project state** — high-level context that doesn't fit in tracking files
- **References** — pointers to external systems and resources

Memory files complement tracking files. Tracking files hold structured project data. Memory files hold the meta-knowledge about how to work with this project effectively.

**Examples:**
- "This client prefers async updates over meetings"
- "Always check existing IDs before creating new meeting records"
- "Portal go-live is March 16 — all decisions should consider this deadline"

---

## Scaling to Multiple Projects

If you manage multiple projects:

- Each project gets its own directory with its own CLAUDE.md
- Skills can be shared across projects (copy to each project's `.claude/skills/`)
- Template files can live in a shared directory and be copied per project
- External tool configuration is per-project (different record IDs, field mappings)

The directory structure and conventions scale naturally — just replicate them for each project.

---

## Final Thoughts

This system works because it combines the strengths of AI assistants (reading, synthesizing, following instructions) with the strengths of structured markdown (version control, portability, readability). The key is consistency:

- **Consistent file structure** → the assistant always knows where to look
- **Consistent ID prefixes** → cross-references always work
- **Consistent skills** → repetitive workflows produce reliable results
- **Consistent habits** → commit often, process transcripts promptly, review weekly

Start simple. Add complexity when you feel the pain of not having it. And commit after every change.
