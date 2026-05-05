# Setting Up Your Project

This chapter walks through creating the directory structure, initializing git, and establishing naming conventions from day one.

---

## Prerequisites

- **Claude Code** (or another AI coding assistant that reads local files)
- **Git** initialized in your project directory
- A text editor for reviewing markdown files
- Optionally: an external tracking tool (Airtable, Linear, Notion, etc.)

---

## Step 1: Create the Directory Structure

```bash
# Create your project root
mkdir -p MyProject

# Core tracking files will live at the root
# Supporting directories:
mkdir -p MyProject/SharedDocs          # Client deliverables
mkdir -p MyProject/Notes/Processed     # Working notes
mkdir -p MyProject/Notes/Archive
mkdir -p MyProject/Transcripts/Processed   # Meeting transcripts
mkdir -p MyProject/Transcripts/Archive
mkdir -p MyProject/.claude/reference   # On-demand reference docs
mkdir -p MyProject/.claude/skills      # Reusable workflow definitions
mkdir -p MyProject/.claude/processes   # Longer process guides
```

Your tree should look like this:

```
MyProject/
├── SharedDocs/
├── Notes/
│   ├── Processed/
│   └── Archive/
├── Transcripts/
│   ├── Processed/
│   └── Archive/
└── .claude/
    ├── reference/
    ├── skills/
    └── processes/
```

---

## Step 2: Initialize Git

```bash
cd MyProject
git init
```

Create a `.gitignore` appropriate for your project. At minimum:

```
.DS_Store
*.tmp
.env
```

Make your first commit with the empty structure:

```bash
git add .
git commit -m "Initial project structure"
```

**Why git matters here:** Every change to your tracking files gets a commit. This gives you a complete audit trail — who changed what, when, and why. This is especially valuable for consulting engagements where accountability matters.

---

## Step 3: Create Core Files

Create these files at the project root. Use the templates from the `templates/` directory in this guide:

| File | Template | Purpose |
|------|----------|---------|
| `CLAUDE.md` | [CLAUDE_md_Template.md](../templates/CLAUDE_md_Template.md) | Hub file — loaded every session |
| `Master_Project_Doc.md` | [Master_Project_Doc_Template.md](../templates/Master_Project_Doc_Template.md) | Deep project context |
| `ActionItems.md` | [ActionItems_Template.md](../templates/ActionItems_Template.md) | Task tracking |
| `DecisionLog.md` | [DecisionLog_Template.md](../templates/DecisionLog_Template.md) | Decision history |
| `ParkingLot.md` | [ParkingLot_Template.md](../templates/ParkingLot_Template.md) | Open questions |
| `ScopeCreep.md` | [ScopeCreep_Template.md](../templates/ScopeCreep_Template.md) | Scope changes |
| `MeetingLog.md` | [MeetingLog_Template.md](../templates/MeetingLog_Template.md) | Meeting attendance |

**Start with CLAUDE.md.** It's the keystone. The other files can be empty shells initially and filled in as the project progresses.

---

## Step 4: Establish Naming Conventions

Pick a naming convention and stick with it. Consistency matters more than the specific format.

**Recommended format:** `[Subject]_[Description]_v[Version].[ext]`

| Rule | Example |
|------|---------|
| Underscores between words | `Acme_Migration_Plan_v1.0.md` |
| Version number on deliverables | `v1.0`, `v1.1`, `v2.0` |
| DRAFT prefix for unconfirmed | `DRAFT_Onboarding_SOP_v0.1.md` |
| NLV prefix for outdated | `NLV_Old_Migration_Plan_v1.0.md` |
| Date in document body | `Last Updated: 2026-02-15` |

**Version rules:**
- `v0.x` — Draft, not yet reviewed
- `v1.0` — First approved version
- `v1.x` — Minor updates to approved version
- `v2.0` — Major revision

---

## Step 5: Establish ID Prefixes

Define your ID prefixes before creating any items. This prevents conflicts and makes cross-referencing work from day one.

| Prefix | File | Example |
|--------|------|---------|
| AI- | ActionItems.md | AI-001 |
| DEC- | DecisionLog.md | DEC-001 |
| PL- | ParkingLot.md | PL-001 |
| SC- | ScopeCreep.md | SC-001 |
| MTG- | MeetingLog.md | MTG-001 |

**Rules:**
- Sequential numbering within each prefix (AI-001, AI-002, AI-003...)
- Never reuse an ID, even if the item is deleted or archived
- Zero-pad to 3 digits for consistency (AI-001 not AI-1)
- If using an external tool, ensure IDs stay in sync

---

## Step 6: First Commit

```bash
git add .
git commit -m "Project setup: core tracking files and CLAUDE.md"
```

You now have a working system. Open Claude Code in your project directory and it will automatically load CLAUDE.md. Try asking it to:

- "Add an action item for setting up the development environment"
- "Log today's kickoff meeting in MeetingLog.md"
- "What's the current status of the project?"

---

## Common Setup Mistakes

**Putting too much in CLAUDE.md.** If your hub file exceeds 200 lines, extract sections into reference docs. The hub should be a map, not an encyclopedia.

**Skipping the "How to Use" sections.** These headers teach your AI assistant how to work with each file. Without them, you'll get inconsistent formatting.

**Not committing frequently.** Commit after every meaningful change. Small, frequent commits give you better rollback granularity.

**Overcomplicating the directory structure.** Start simple. Add subdirectories as needed, not preemptively.

---

Next: [03 - Writing Your CLAUDE.md](03_Writing_Your_CLAUDE_MD.md)
