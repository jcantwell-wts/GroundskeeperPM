# Skills and Processes

Skills are reusable workflows your AI assistant can execute on command. They're the automation layer of this system — instead of explaining the same multi-step process every session, you define it once and invoke it by name.

---

## What Is a Skill?

A skill is a markdown file in `.claude/skills/` that defines:

1. **Purpose** — what it does and when to use it
2. **Input** — what it needs to start
3. **Process** — step-by-step instructions
4. **Output** — what it produces and where it goes
5. **Quality Checklist** — how to verify the result

Skills are invoked with a slash command (e.g., `/process-transcript`, `/session-start`, `/weekly-status`). When invoked, Claude Code loads the skill file and follows its instructions.

**Sample skills:**
- [Session Start](../samples/skill_session_start.md) — beginning-of-session routine
- [Process Transcript](../samples/skill_process_transcript.md) — meeting transcript processing
- [Weekly Status](../samples/skill_weekly_status.md) — status report generation

---

## Skill Anatomy

Every skill follows this structure:

```markdown
# [Skill Name]

Use this skill when [trigger condition].

## Purpose
[What it does — 1-2 sentences]

## When to Use
- [Trigger 1]
- [Trigger 2]

## Input
- [Required input 1]
- [Optional input 2]

## Process
1. [Step 1]
2. [Step 2]
3. [Step 3]

## Output
[What it produces, where it goes, what format]

## Quality Checklist
- [ ] [Verification 1]
- [ ] [Verification 2]
```

---

## Three Skill Patterns

### Pattern 1: Data Gathering → Summary

**Examples:** Session start, weekly status report, project health check

**Shape:**
1. Read from multiple sources (files, external tools)
2. Analyze and synthesize
3. Present a formatted summary

**Key design choice:** Define what "good" looks like in the output format section. If you want a table, show the table structure. If you want bullet points, show the format.

### Pattern 2: Input Processing → Structured Output

**Examples:** Transcript processing, note extraction, document review

**Shape:**
1. Accept raw input (transcript, notes, document)
2. Extract structured data (decisions, action items, questions)
3. Update multiple tracking files
4. Archive the source material

**Key design choice:** Define extraction rules explicitly. "Extract action items" is vague. "If someone says 'we'll look into this' → flag as action item with TBD deadline" is actionable.

### Pattern 3: Template → Populated Document

**Examples:** SOP creation, vendor evaluation, meeting agenda prep

**Shape:**
1. Load a template or framework
2. Gather information through questions or file reads
3. Fill in the template with project-specific content
4. Output a complete document

**Key design choice:** Include the template structure in the skill file so the assistant doesn't have to look it up.

---

## Skills vs. Process Guides

| | Skills | Process Guides |
|---|--------|----------------|
| **Audience** | AI assistant (executed automatically) | Humans (or assistant as reference) |
| **Length** | 50-150 lines | Can be much longer |
| **Format** | Structured steps with clear inputs/outputs | Explanatory, with context and edge cases |
| **Location** | `.claude/skills/` | `.claude/processes/` |
| **Invocation** | Slash command (`/skill-name`) | Read on demand |

**Use a skill when** the workflow is repeatable and the steps don't change much between runs.

**Use a process guide when** the workflow requires judgment, has many edge cases, or is primarily for human reference.

**They can work together:** A skill can reference a process guide for edge cases. For example, a transcript processing skill might say: "For complex vendor discussions, see .claude/processes/vendor_evaluation_guide.md for extraction criteria."

---

## Writing Effective Skills

### Be Specific About Input

**Bad:** "A transcript file"
**Good:** "Transcript file from Transcripts/ folder. Supported formats: JSON (Fireflies export), Markdown, Plain text."

### Be Explicit About Output

**Bad:** "Update the tracking files"
**Good:** "Add new items to ActionItems.md with next available AI-XXX IDs. Cross-reference with DEC-XXX IDs for any decisions extracted."

### Include Format Examples

Show the exact output format. Your assistant will match it closely:

```markdown
## Output Format

| Action | Owner | Deadline | Priority | ID |
|--------|-------|----------|----------|----|
| [Task] | [Name] | [Date/TBD] | [P1-P4] | AI-XXX |
```

### Use the Quality Checklist

The checklist is your testing framework. After the assistant completes the skill, it should verify each item. Include the checks that matter most:

```markdown
## Quality Checklist
- [ ] All speakers properly attributed
- [ ] Action items have specific owners (not "team")
- [ ] Cross-references added between related items
- [ ] Source file moved to Processed/
```

---

## Installing Skills

1. Write the skill file in `.claude/skills/`
2. Name it descriptively: `process-transcript.md`, `session-start.md`, `weekly-status.md`
3. Reference it in CLAUDE.md if it's part of a standard workflow (e.g., session startup)
4. Invoke with `/skill-name` (the filename without `.md`)

---

## Evolving Skills

Skills improve through use. After each invocation:

- **Did the output match expectations?** If not, adjust the output format section.
- **Did the assistant miss something?** Add it to the extraction rules or process steps.
- **Was the quality checklist useful?** Add or remove items based on what actually matters.
- **Did it take too long?** Simplify steps or split into smaller skills.

Don't try to write the perfect skill on day one. Start with the basics and refine through iteration.

---

Next: [07 - External Tool Integration](07_External_Tool_Integration.md)
