# Groundskeeper

A project management system you tend with Claude Code. Pick a path — local markdown files in git, or an Airtable backend with an optional client-facing portal — and Claude handles the rest: action items, decisions, parking-lot questions, scope changes, meetings, milestones, and weekly status updates.

Distilled from a real, production PM system that has managed a multi-month technology consulting engagement — tracking hundreds of action items, dozens of decisions, meeting transcripts, and scope changes. We've extracted the architecture and workflows so you can build your own version with whatever tools you prefer, from markdown alone to a fully-integrated Airtable + portal stack.

---

## Who This Is For

- **Consultants and freelancers** managing client engagements
- **Project managers** who want AI-assisted tracking
- **Solo operators** who need structured project management without heavyweight tools
- **Teams** exploring how AI assistants can be integrated into PM workflows

**Prerequisites:**
- [Claude Code](https://claude.com/claude-code) (or another AI coding assistant that reads local files)
- A git repository for your project
- Optionally: an external tool for team visibility (Airtable, Linear, Notion, etc.)

---

## What You'll Build

A system where:
- A **hub file** (`CLAUDE.md`) loads automatically every session, orienting your assistant
- **Structured markdown tables** serve as a version-controlled project database
- **ID prefixes** (AI-001, DEC-015, PL-023) create cross-references between documents
- **Skills** (reusable workflow definitions) automate transcript processing, status reports, and session startup
- **Reference docs** load on demand, keeping context lean

Pick one of two paths — the rest of the guide applies to both:

| Path | Description |
|------|-------------|
| **Markdown-only** | All structured data in local markdown files committed to git. AI assistant reads and writes them. No external tool. Solo-friendly, fully portable. |
| **Airtable** | All structured data lives in Airtable. AI assistant reads and writes via the bundled [mcp-airtable/](mcp-airtable/) server. Markdown is used only for narrative docs (CLAUDE.md, Master_Project_Doc, transcripts). Pairs naturally with a Softr / Retool / Glide front-end for a client-facing portal. |

The two paths don't mix — pick one. Chapter 07 covers the Airtable path; if you're staying markdown-only you can skip it entirely.

---

## Reading Order

### Guide (start here)

| # | Chapter | What You'll Learn |
|---|---------|-------------------|
| 1 | [Core Concepts](guide/01_Core_Concepts.md) | The 6 architectural ideas that make the system work |
| 2 | [Setting Up Your Project](guide/02_Setting_Up_Your_Project.md) | Directory structure, git, naming conventions, ID prefixes |
| 3 | [Writing Your CLAUDE.md](guide/03_Writing_Your_CLAUDE_MD.md) | Section-by-section hub file walkthrough |
| 4 | [Building Tracking Files](guide/04_Building_Tracking_Files.md) | Action items, decisions, parking lot, scope, meetings |
| 5 | [Reference Docs and Context](guide/05_Reference_Docs_and_Context.md) | On-demand docs, layered loading, when to extract |
| 6 | [Skills and Processes](guide/06_Skills_and_Processes.md) | Reusable workflow templates, skill anatomy |
| 7 | [External Tool Integration](guide/07_External_Tool_Integration.md) | Airtable/Linear/Notion patterns, MCP servers |
| 8 | [Operating the System](guide/08_Operating_the_System.md) | Daily workflows, failure modes, evolving the system |

### Templates (copy and customize)

| Template | Purpose |
|----------|---------|
| [CLAUDE.md Template](templates/CLAUDE_md_Template.md) | Annotated hub file with placeholders |
| [Action Items](templates/ActionItems_Template.md) | Task tracking with examples |
| [Decision Log](templates/DecisionLog_Template.md) | Decision history with narrative examples |
| [Parking Lot](templates/ParkingLot_Template.md) | Open questions tracker |
| [Scope Creep](templates/ScopeCreep_Template.md) | Scope change documentation |
| [Meeting Log](templates/MeetingLog_Template.md) | Meeting attendance tracking |
| [Master Project Doc](templates/Master_Project_Doc_Template.md) | Comprehensive project context |
| [Reference Doc](templates/Reference_Doc_Template.md) | Generic reference document structure |
| [Milestones](templates/Milestones_Template.md) *(optional)* | Phase milestone tracking |
| [Project Updates](templates/Project_Updates_Template.md) *(optional)* | Weekly status summaries |
| [Invoices](templates/Invoices_Template.md) *(optional)* | Invoice and payment tracking |

### Sample Skills (adapt to your workflows)

| Skill | What It Does |
|-------|-------------|
| [Session Start](samples/skill_session_start.md) | Beginning-of-session orientation and status check |
| [Process Transcript](samples/skill_process_transcript.md) | Convert meeting transcripts to structured data |
| [Weekly Status](samples/skill_weekly_status.md) | Generate weekly progress reports from tracking files |

---

## Quick Start (for the impatient)

Clone this repo, then run the setup script from anywhere:

```bash
git clone https://github.com/jcantwell-wts/GroundskeeperPM.git gk
./gk/setup.sh MyProject
```

The script asks a handful of questions (client name, consultant, engagement type, kickoff date, architecture choice, which optional tracking files to include) and bootstraps a complete project: directory tree, customized `CLAUDE.md`, all tracking files, `.gitignore`, and an initial git commit.

Then:

```bash
cd MyProject
claude   # open Claude Code
```

You now have a working markdown-only system. If later you want to mirror this to Airtable / Linear / Notion / Sheets, see [Chapter 07](guide/07_External_Tool_Integration.md) — it's entirely optional.

Read [Chapter 01](guide/01_Core_Concepts.md) when you want to understand *why* the system works the way it does.

### Manual setup (if you'd rather not run the script)

```bash
# 1. Create project structure
mkdir -p MyProject/{SharedDocs,Notes/{Processed,Archive},Transcripts/{Processed,Archive},.claude/{reference,skills,processes}}

# 2. Copy templates (rename each *_Template.md → *.md)
cp gk/templates/CLAUDE_md_Template.md MyProject/CLAUDE.md
cp gk/templates/ActionItems_Template.md MyProject/ActionItems.md
cp gk/templates/DecisionLog_Template.md MyProject/DecisionLog.md
cp gk/templates/ParkingLot_Template.md MyProject/ParkingLot.md
cp gk/templates/ScopeCreep_Template.md MyProject/ScopeCreep.md
cp gk/templates/MeetingLog_Template.md MyProject/MeetingLog.md
cp gk/templates/Master_Project_Doc_Template.md MyProject/Master_Project_Doc.md

# 3. Customize CLAUDE.md, then commit
cd MyProject && git init && git add -A && git commit -m "Initial project setup"
```

---

## Reference Implementation

The patterns in this guide are tool-agnostic. Yours can look completely different — including markdown-only with no external tool at all. For transparency, here's one specific stack that works:

- **Claude Code** — AI assistant (Claude Opus via CLI)
- **Git** — Version control and audit trail
- **Airtable** *(Airtable path only)* — External tool for team visibility and collaboration
- **[mcp-airtable/](mcp-airtable/)** *(Airtable path only)* — Bundled MCP server that gives Claude direct CRUD access to your Airtable base
- **Softr / Retool / Glide** *(optional)* — Front-end portal layer over Airtable for client-facing views (see Chapter 07)
- **Fireflies.ai** *(optional)* — Meeting transcription (JSON export)

Pick one of the two paths and use only what that path needs.

---

## Author

Created by James Cantwell at The Cantwell Advisory.

## License

[MIT](LICENSE) — adapt freely for your own projects, commercial or otherwise.
