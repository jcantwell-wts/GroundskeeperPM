# Writing Your CLAUDE.md

CLAUDE.md is the single most important file in the system. It loads automatically at the start of every session and tells your AI assistant everything it needs to orient itself. This chapter walks through each section and explains what belongs here — and what doesn't.

**Template:** [CLAUDE_md_Template.md](../templates/CLAUDE_md_Template.md)

---

## The Principle: Map, Not Encyclopedia

CLAUDE.md should be a concise map of your project. It answers:

- **What** is this project?
- **Where** is everything?
- **How** are things organized?
- **When** should additional context be loaded?

It should NOT contain the detailed content itself. That's what reference docs are for.

**Target length:** Under 200 lines. Every line that's always loaded but rarely relevant is wasted context.

---

## Section-by-Section Walkthrough

### Quick Reference

```markdown
## Quick Reference

**Client:** Acme Corp
**Consultant:** Your Name
**Engagement:** CRM Migration & Process Documentation
**Project Kickoff:** January 15, 2026
```

**Purpose:** Instant orientation. Your assistant knows who, what, and since when.

**What to include:** Client name, your name/role, engagement type, start date.

**What NOT to include:** Full company background (that's Master_Project_Doc territory).

---

### Reference Documents Table

```markdown
## Reference Documents (Load As Needed)

| Reference File | Load When Needed For |
|----------------|---------------------|
| .claude/reference/Personnel.md | Personnel questions, org structure |
| .claude/reference/Tech_Stack.md | Vendor evaluation, integrations |
```

**Purpose:** This is the "spoke" part of hub-and-spoke. It tells the assistant what reference docs exist and *when* to load them, without loading them now.

**Tips:**
- The "Load When Needed For" column is critical — it's the trigger condition
- Keep the table under 10 rows; if you have more, you may need to reorganize
- Use relative paths so links work from any system

---

### File Organization

```markdown
## File Organization

```
/MyProject
├── CLAUDE.md
├── ActionItems.md
├── ...
```
```

**Purpose:** A directory map so the assistant knows where files live without running `ls` or `find`.

**Tips:**
- Include comments after each entry explaining its purpose
- Update this when you add new directories
- Don't list every file — just the structure and key files

---

### File Naming Standards

```markdown
## File Naming Standards

**Format:** `[Subject]_[Description]_v[Version].[ext]`
```

**Purpose:** Consistency. When the assistant creates files, it follows these rules automatically.

**What to include:** Format template, version rules, DRAFT convention, archival convention (NLV_ prefix).

---

### External Tool Integration

```markdown
## External Tool Integration

**Tool:** Airtable
**Sync Method:** Bidirectional via MCP
```

**Purpose:** If you sync with an external tool, document the connection method and session startup routine here.

**What to include:** Tool name, sync method, session startup steps, key commands.

**What NOT to include:** Detailed field mappings (extract to a reference doc if your tool has many fields).

**Skip this section entirely** if you don't use an external tool. Markdown-only is a perfectly valid setup.

---

### Key IDs

```markdown
## Key IDs

| Entity | ID |
|--------|-----|
| **Project:** Acme Migration | `rec123abc` |
```

**Purpose:** Frequently-referenced record IDs from your external tool, stored here so the assistant doesn't look them up every time.

**Skip this section** if you don't use an external tool with record IDs.

---

### Tracking Tables

```markdown
## Tracking Tables

| File | Purpose | ID Prefix |
|------|---------|-----------|
| ActionItems.md | Tasks with owners | AI-XXX |
```

**Purpose:** The Rosetta Stone. Maps each tracking file to its purpose and ID prefix convention. This is what makes cross-referencing work.

---

### Working Principles

```markdown
## Working Principles

1. **Internal before external:** Fix internal ops before client-facing changes
2. **Document everything:** If it's not written down, it didn't happen
3. **Lean team:** Only 2 resources, solutions must be simple
```

**Purpose:** Decision-making guidelines. When the assistant faces ambiguity, these principles help it make better suggestions without asking.

**Tips:**
- 3-7 principles is the sweet spot
- Each should be actionable, not aspirational
- These often emerge from early project meetings — listen for phrases like "our philosophy is..." or "we always..."

---

### Session Type Guidelines

```markdown
## Session Type Guidelines

- **Quick tasks:** Core CLAUDE.md only
- **Strategic planning:** + Strategic Context + Tech Stack
- **Personnel questions:** + Personnel Directory
```

**Purpose:** Explicit loading instructions based on work type. Prevents the assistant from loading everything "just in case."

**Tips:**
- List 4-6 common session types
- For each, specify which reference docs to add
- "Quick tasks: Core CLAUDE.md only" should always be an option

---

## What Does NOT Belong in CLAUDE.md

| Don't put this here | Put it here instead |
|---------------------|---------------------|
| Full personnel directory | `.claude/reference/Personnel.md` |
| Detailed tech stack | `.claude/reference/Tech_Stack.md` |
| Complete project history | `Master_Project_Doc.md` |
| Meeting notes | `MeetingLog.md` + `Transcripts/` |
| Process documentation | `.claude/processes/` |
| Action item details | `ActionItems.md` |

**The test:** If you removed a section from CLAUDE.md, would most sessions still work fine? If yes, extract it.

---

## Evolving CLAUDE.md Over Time

Your CLAUDE.md will change as the project evolves:

- **Week 1:** Minimal — Quick Reference, File Org, Working Principles
- **Month 1:** Add Reference Docs table, Tracking Tables, Session Type Guidelines
- **Month 2+:** Add External Tool Integration (if applicable), Key IDs
- **Ongoing:** Remove sections for completed phases, add new reference docs

Review CLAUDE.md every 2-4 weeks. Ask: "Is everything here still relevant? Is anything missing?"

---

Next: [04 - Building Tracking Files](04_Building_Tracking_Files.md)
