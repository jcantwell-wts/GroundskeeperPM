# Core Concepts

This chapter covers the six architectural ideas that make the system work. Everything else in this guide is an implementation detail of these concepts.

---

## 1. Hub-and-Spoke Context Loading

Your AI assistant has a limited context window. Loading everything at once wastes tokens on irrelevant information. Instead, use a **hub file** (`CLAUDE.md`) that loads automatically every session and contains:

- Project identity (who, what, when)
- Pointers to reference documents (loaded on demand)
- File organization map
- Key conventions and IDs
- Working principles

Reference documents (personnel directory, tech stack details, strategic context) live in separate files and are loaded **only when the task requires them**. The hub file tells the assistant *what exists* and *when to load it*.

```
CLAUDE.md (always loaded)
    ├── reference/Personnel.md       ← loaded for "who owns this?"
    ├── reference/Tech_Stack.md      ← loaded for vendor questions
    ├── reference/Strategy.md        ← loaded for roadmap work
    └── reference/Standards.md       ← loaded for deliverable creation
```

**Why this matters:** A 200-line hub file leaves room for actual work. A 2,000-line monolith crowds out the conversation.

**Rule of thumb:** If a section of CLAUDE.md is only relevant to 1 in 5 tasks, extract it to a reference doc.

---

## 2. Structured Data as Database

Your project tracking data — action items, decisions, parking lot items — needs to live somewhere structured and queryable. There are two paths:

| Path | How It Works | Best For |
|------|-------------|----------|
| **Markdown-only** | All structured data in local markdown tables, version-controlled in git | Solo operators, short engagements, maximum portability |
| **Airtable** | All structured data in Airtable; markdown is used only for narrative docs (CLAUDE.md, Master Project Doc, transcripts). Optional Softr / Retool / Glide front-end for a client-facing portal | Teams, client-facing dashboards, multi-project setups |

**Pick one.** The two paths don't mix — picking both means maintaining two sources of truth and reconciling them. The rest of this guide applies to both paths. Chapter 07 is the only chapter that's Airtable-specific — skip it if you're staying markdown-only.

**Markdown tables** are lightweight and version-controlled:

- **Human-readable** — open in any editor, review in any diff tool
- **AI-parseable** — your assistant can read, query, and update them
- **Git-trackable** — every change has a commit, author, and timestamp
- **Tool-agnostic** — no vendor lock-in, no API required

**Airtable** offers structured collaboration, filtered views, and can power a client-facing portal (via Softr, Retool, Glide, or similar) without giving clients direct access to your backend. The bundled [mcp-airtable/](../mcp-airtable/) server gives Claude direct CRUD access to your base.

The ID prefix system (Concept 3) works the same in either path — AI-042 is AI-042 whether it lives in a markdown row or an Airtable record.

For markdown-based tables, each tracking file follows a consistent structure:

```markdown
# [Project] - [Document Type]

**Last Updated:** YYYY-MM-DD

## How to Use This Document
[Status values, conventions, cross-references]

## Active Items

| ID | Description | Owner | Status | ... |
|----|-------------|-------|--------|-----|
| AI-001 | Do the thing | Alice | TODO | ... |
```

**The "How to Use" header is critical.** It tells both humans and AI assistants what the status values mean, how to update the document, and where items go when they're resolved.

---

## 3. ID Prefix Cross-Referencing

Every trackable item gets a unique ID with a prefix that identifies its type:

| Prefix | Type | Example |
|--------|------|---------|
| `AI-` | Action Item | AI-042 |
| `DEC-` | Decision | DEC-015 |
| `PL-` | Parking Lot | PL-023 |
| `SC-` | Scope Change | SC-001 |
| `MTG-` | Meeting | MTG-017 |
| `TK-` | Sub-task | TK-003 |
| `MS-` | Milestone | MS-002 |

These IDs create a web of cross-references across documents:

```markdown
<!-- In ActionItems.md -->
| AI-064 | Deploy portal MVP | James | P1 | IN PROGRESS | See [DEC-015], [SC-002] |

<!-- In DecisionLog.md -->
### DEC-015: Portal Platform Selection
**Related:** AI-064, AI-065, SC-001

<!-- In ParkingLot.md -->
| PL-066 | Portal access permissions | Open | Related to AI-068 |
```

**Why this matters:** When your assistant reads one document, it can follow references to get full context. When you search for `DEC-015`, every file that references that decision appears. This is your project's connective tissue.

**Practical tip:** Use sequential numbering within each prefix. Use `airtable_get_next_id` or a simple counter — don't overthink it.

---

## 4. Skills as Reusable Workflows

A **skill** is a markdown file that defines a repeatable workflow your AI assistant can execute. Skills have:

- **Purpose** — what it does and when to use it
- **Input** — what it needs to start
- **Process** — step-by-step instructions
- **Output** — what it produces and where it goes
- **Quality Checklist** — how to verify the result

```markdown
# Process Transcript

## Purpose
Convert raw meeting transcripts into structured summaries.

## Input
- Transcript file from Transcripts/ folder

## Process
1. Read transcript, preserve speaker attribution
2. Extract metadata (date, attendees, duration)
3. Identify decisions made
4. Extract action items with owners
5. Flag open questions

## Output
Processed summary → Transcripts/Processed/[date]_[topic]_Summary.md

## Quality Checklist
- [ ] All speakers properly attributed
- [ ] Action items have owners
- [ ] Cross-references to DecisionLog
```

Skills are invoked by name (e.g., `/process-transcript`) and give your assistant a detailed playbook instead of vague instructions. They compound: each skill you write saves time on every future invocation.

**Skills vs. Process Guides:** Skills are for the AI assistant to execute. Process guides are longer reference documents for humans (or for the assistant to consult). A skill might reference a process guide for edge cases.

---

## 5. Source of Truth Hierarchy

Even within one path, you have multiple kinds of artifact. Each path has a clear priority order:

**Markdown-only path:**
```
1. Local markdown tracking files  ← authoritative for structured data
2. CLAUDE.md, Master_Project_Doc  ← authoritative for narrative
3. Meeting transcripts            ← raw input, processed into #1 / #2
4. Notes and drafts               ← working material
```

**Airtable path:**
```
1. Airtable                       ← authoritative for structured data
2. Local CLAUDE.md, Master_Project_Doc  ← authoritative for narrative
3. Meeting transcripts            ← raw input, processed into #1 / #2
4. Notes and drafts               ← working material
```

The key is **clarity about which source wins when there's a conflict.** Both paths work. What doesn't work is ambiguity — or trying to keep markdown tracking files and Airtable in sync.

When using Airtable with a portal layer (Softr / Retool / Glide), human edits via the portal and Claude edits via the MCP both write directly to Airtable. The `Last_Modified_Source` field on each record tells you which side wrote last — see Chapter 07.

---

## 6. Archival Over Deletion

Never delete project artifacts. Instead:

| Instead of... | Do this... |
|----------------|------------|
| Deleting an outdated file | Prefix with `NLV_` (No Longer Valid) |
| Removing a completed item | Move to "Completed" section with date |
| Discarding a processed transcript | Move to `Processed/` subfolder |
| Throwing away old notes | Move to `Archive/` subfolder |

**Why:** Consulting and project management work requires audit trails. A decision that seems irrelevant today may be critical context in three months. Deletion destroys context that cross-references depend on.

Git history provides some protection, but explicit archival is better because:
- It's visible without running `git log`
- Your assistant can find archived items without digging through history
- It communicates intent ("this was deliberately archived" vs. "this was accidentally lost")

---

## Putting It Together

These six concepts reinforce each other:

1. The **hub file** points to everything → the assistant always knows where to look
2. **Structured markdown** makes everything readable and queryable
3. **ID prefixes** create links between documents → nothing exists in isolation
4. **Skills** automate repetitive workflows → consistent quality, less effort
5. **Source of truth hierarchy** prevents conflicts → one place to check
6. **Archival over deletion** preserves context → decisions stay traceable

You don't need all of these on day one. Start with the hub file and one tracking file, then layer in complexity as your project grows.

---

Next: [02 - Setting Up Your Project](02_Setting_Up_Your_Project.md)
