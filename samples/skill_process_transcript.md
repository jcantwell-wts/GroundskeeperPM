# Process Transcript

<!--
  SAMPLE SKILL: Transcript Processing
  ====================================
  This skill converts raw meeting transcripts into structured summaries
  and updates tracking files. Customize the output format, extraction
  rules, and file locations for your project.

  To install: Copy to .claude/skills/ and reference in CLAUDE.md.
  To invoke: /process-transcript (or whatever name you choose)

  Supported transcript sources (customize to your tools):
  - Fireflies.ai (JSON export)
  - Otter.ai (text export)
  - Google Meet transcription
  - Manual notes (markdown or plain text)
-->

Use this skill when processing meeting transcripts into structured summaries.

## Purpose

Convert raw meeting transcripts into structured summaries, extract action items, decisions, and open questions, and update the appropriate tracking files.

## Input

- Transcript file from `Transcripts/` folder
- Supported formats: JSON (automated export), Markdown, Plain text
- Optionally: previous meeting context or related decisions

## Process

### Step 1: Read and Parse

1. Read the transcript file
2. Identify speakers and their attributions
3. Calculate meeting duration
4. Note the meeting date and type

### Step 2: Extract Structured Data

Work through the transcript and extract:

| Extract | Destination | ID Prefix |
|---------|-------------|-----------|
| Decisions made | DecisionLog.md | DEC-XXX |
| Action items with owners | ActionItems.md | AI-XXX |
| Open questions | ParkingLot.md | PL-XXX |
| Meeting metadata | MeetingLog.md | MTG-XXX |
| Scope discussions | ScopeCreep.md | SC-XXX |

### Step 3: Create Summary

Write the processed summary to: `Transcripts/Processed/[YYYY-MM-DD]_[Meeting-Topic]_Summary.md`

### Step 4: Update Tracking Files

- Add new action items to ActionItems.md with next available AI-XXX IDs
- Add new decisions to DecisionLog.md with next available DEC-XXX IDs
- Add new questions to ParkingLot.md with next available PL-XXX IDs
- Add meeting entry to MeetingLog.md with next MTG-XXX ID
- Cross-reference new items with each other

### Step 5: Move Source File

Move the original transcript to `Transcripts/Processed/`

## Output Format

```markdown
# Meeting Summary: [Topic]

**Date:** YYYY-MM-DD
**Duration:** [X minutes]
**Attendees:** [List of participants]
**Processed:** YYYY-MM-DD

---

## Executive Summary

[1-2 sentence overview of meeting purpose and key outcomes]

---

## Key Discussion Points

### [Topic 1]
- [Point with speaker attribution]
- [Supporting details]

---

## Decisions Made

| Decision | Made By | Rationale | DecisionLog ID |
|----------|---------|-----------|----------------|
| [What] | [Who] | [Why] | DEC-XXX |

---

## Action Items Extracted

| Action | Owner | Deadline | Priority | ActionItems ID |
|--------|-------|----------|----------|----------------|
| [Task] | [Name] | [Date/TBD] | [P1-P4] | AI-XXX |

---

## Open Questions

| Question | Context | ParkingLot ID |
|----------|---------|---------------|
| [Question] | [Why it matters] | PL-XXX |

---

## Follow-up / Next Steps

1. [Immediate next action]
2. [Scheduled follow-up]
```

## Special Instructions

### Speaker Attribution
- ALWAYS preserve speaker names — critical for accountability
- Format: "Sarah noted that..." or "[Sarah Chen]: ..."

### Decisions
- Capture both viewpoints if there was disagreement
- Note who has decision authority vs. who provided input
- Include what was rejected, not just what was chosen

### Action Items
- "We'll look into this" → flag as action item with TBD deadline
- Owner should be a specific person, not "the team"
- If deadline is implied but not stated, note as "TBD — implied [timeframe]"

### Cross-Referencing
- Link new items to existing items where relevant
- If a discussion references a previous decision, note the DEC-XXX ID

## Quality Checklist

- [ ] All speakers properly attributed
- [ ] Decisions have rationale, not just the outcome
- [ ] Action items have specific owners and deadlines (or TBD)
- [ ] Open questions captured with enough context to understand later
- [ ] All new items assigned sequential IDs in the correct prefix
- [ ] Cross-references added between related items
- [ ] Tracking files updated (ActionItems, DecisionLog, ParkingLot, MeetingLog)
- [ ] Source transcript moved to Processed/
- [ ] Summary is professional and ready for team sharing
