# External Tool Integration: The Airtable Path

> **Skip this chapter if you're staying markdown-only.** Everything in chapters 1–6 and chapter 8 works without any external tool. This chapter covers the Airtable path — what to do when you want a structured backend, multi-collaborator workflows, or a client-facing portal.

This guide ships with one fully-supported external-tool configuration: **Airtable** as the structured-data store, with an optional **Softr** (or Retool / Glide / Stacker) front-end on top as a client portal. The bundled MCP server at [mcp-airtable/](../mcp-airtable/) gives Claude direct CRUD access to your Airtable base.

```
                ┌────────────────┐
                │   Claude Code  │
                └────────┬───────┘
                         │ MCP
                         ↓
                ┌────────────────┐         ┌─────────────────┐
                │    Airtable    │ ←────── │  Softr / Retool │
                │   (your data)  │         │     (portal)    │
                └────────────────┘         └─────────────────┘
                                                    ↑
                                              Client sees this
```

Both Claude (via the MCP) and the portal write **directly** to Airtable. There is **no markdown↔Airtable sync** — markdown files in the Airtable path are limited to narrative documents (CLAUDE.md, Master_Project_Doc, transcripts, working notes).

---

## Why Airtable

Other tools (Linear, Notion, Sheets, GitHub Projects) can play the same role with a different MCP. Airtable is the bundled default because:

- Flexible schema lets you customize tables per engagement
- Solid REST API and well-supported JavaScript SDK
- Native multi-record links handle cross-references between tables
- Pairs cleanly with no-code portal tools (Softr is the most common pairing)
- Per-seat pricing is reasonable for small consulting teams

**Substituting other tools:** the patterns in this chapter — direct CRUD via MCP, a portal layer, `Last_Modified_Source` to distinguish edits — apply to any backend. To use Linear or Notion instead, swap in a different MCP server and adjust the schema.

---

## Setting Up the Bundled MCP

The bundled server is a Node.js MCP exposing typed CRUD tools to Claude Code. Four steps:

1. **Install:**
   ```bash
   cd mcp-airtable
   npm install
   npm run build
   ```

2. **Get your Airtable credentials:**
   - **Personal Access Token (PAT):** create at [airtable.com/create/tokens](https://airtable.com/create/tokens) with scopes `data.records:read`, `data.records:write`, `schema.bases:read`
   - **Base ID:** open your base in Airtable — the URL contains an `app...` ID

3. **Configure:**
   ```bash
   cp .env.example .env
   # Edit .env with your PAT and base ID
   ```

4. **Add to Claude Code:**
   ```bash
   claude mcp add gk-airtable node /absolute/path/to/mcp-airtable/dist/index.js
   ```

See [mcp-airtable/README.md](../mcp-airtable/README.md) for the full setup guide, the tool reference, and troubleshooting.

---

## Schema Setup

The `mcp-airtable/setup/` folder ships CSV templates for the core tables:

- `Decisions_Template.csv` — Decisions table column structure
- `Parking_Lot_Template.csv` — Parking Lot table column structure

To set up a new Airtable base:

1. Create a new base in Airtable
2. Import each CSV as a new table (Airtable's "Import a CSV file" option preserves headers)
3. Adjust field types for any column that imported as text but should be a single-select, date, or linked-record field
4. Replicate the same column structure for the remaining tables (Tasks, Meetings, Scope Changes, Milestones, Project Updates, Invoices) — see [Chapter 04](04_Building_Tracking_Files.md) for the canonical column lists

The bundled MCP expects table names to match the defaults in `mcp-airtable/src/config.ts`. Edit that file if your base uses different names.

---

## The Client Portal Pattern (Softr / Retool / Glide)

The Airtable path's biggest payoff is pairing the database with a polished, branded front-end that clients use without seeing (or needing a license for) Airtable itself.

```
              ┌──────────────┐
              │  Claude Code │
              └──────┬───────┘
                     ↓ MCP
              ┌──────────────┐
              │   Airtable   │
              └──────┬───────┘
                     ↓
              ┌──────────────┐
              │    Softr     │  ← client logs in here
              │   (portal)   │
              └──────────────┘
```

**How it works:**
- Airtable is the database
- Softr (or Retool / Glide / Stacker) provides a branded interface — forms, dashboards, filtered views
- Clients interact only with the portal — they check status, submit requests, view reports
- You manage the data through Claude Code + the bundled MCP
- Both Claude and the portal write to the same Airtable base; the `Last_Modified_Source` field records which side wrote last

**Why this is powerful:**
- Clients get a professional experience without tool licenses
- You maintain full control of the data structure
- Portal can show filtered views (each client sees only their project)
- Same backend can power multiple portals or views per project

**Portal tool comparison:**

| Tool | Backend Support | Best For |
|------|----------------|----------|
| Softr | Airtable, Google Sheets | No-code, fast setup, PWA support, custom domains |
| Retool | Airtable, Postgres, APIs | Developer-oriented, more powerful, internal tools |
| Glide | Google Sheets, Airtable | Mobile-first, simple, fast prototyping |
| Stacker | Airtable | Purpose-built for Airtable portals |

---

## Why `Last_Modified_Source` Matters

In the Airtable path, two systems write directly to the same database:

- **Claude (via the MCP)** updates records when you process transcripts, log decisions, or move tasks through statuses
- **The portal (Softr / Retool / Glide)** updates records when a client or team member edits something through the front-end

You need to know which side wrote last. Without that, Claude can't answer "what changed since I last looked?" — you'd have to manually compare every record.

Every record in your Airtable base should have these three fields:

| Field | Type | Purpose |
|-------|------|---------|
| `Claude_ID` | text | The user-facing ID — `AI-042`, `DEC-015`, `PL-023`. Stays stable even when Airtable's internal record IDs (`recXXX...`) are inconvenient to reference. |
| `Last_Modified_Source` | single-select (`Claude` / `Softr` / `Other`) | Which writer touched this record last |
| `Last_Modified_At` | datetime | Timestamp of the last edit |

The MCP stamps `Last_Modified_Source = Claude` on every write it makes. The portal stamps `Last_Modified_Source = Softr` (or whatever portal you use). At session start, Claude calls the MCP's `get_pending_items` tool to surface records where `Last_Modified_Source != Claude` since the last review — those are the human edits Claude hasn't seen yet.

This is a clean pattern: no markdown↔Airtable reconciliation, no conflict detection, no audit log to maintain — Airtable's native field history handles per-cell history, and `Last_Modified_Source` tells you which writer needs Claude's attention.

---

## MCP Tool Reference

The bundled MCP exposes these tools to Claude:

| Tool | Purpose |
|------|---------|
| `airtable_get_next_id` | Generate the next sequential `Claude_ID` for a table (next AI-XXX, DEC-XXX, etc.) |
| `airtable_create_record` | Create a new record in a specific table |
| `airtable_update_record` | Update fields on a record by `Claude_ID` |
| `airtable_list_records` | Query records with filters (by status, owner, project, etc.) |
| `airtable_get_record` | Fetch a single record by `Claude_ID` |
| `airtable_get_project_summary` | Status overview for a project (open vs. complete tasks, recent decisions, blockers) |
| `airtable_get_pending_items` | Records where `Last_Modified_Source != Claude` — surfaces team/portal edits awaiting review |
| `airtable_get_recent_changes` | Records modified in the last N days |

See [mcp-airtable/README.md](../mcp-airtable/README.md) for full signatures, parameters, and example invocations.

---

## Transcript Integration

Meeting transcript processing is a common workflow regardless of path. The flow:

```
Recording Tool (Fireflies, Otter, Google Meet)
    ↓ export
Transcripts/ folder (JSON, text, or markdown)
    ↓ /process-transcript skill
Action items, decisions, parking-lot items extracted
    ↓
[Markdown path]    Claude updates ActionItems.md, DecisionLog.md, etc.
[Airtable path]    Claude calls airtable_create_record for each new item
```

### Transcript Sources

| Tool | Export Format | Integration |
|------|-------------|-------------|
| Fireflies.ai | JSON (speaker-attributed) | Download or API export to Transcripts/ |
| Otter.ai | Text or markdown | Export and save to Transcripts/ |
| Google Meet | Text (if transcription enabled) | Copy from Google Docs |
| Manual notes | Markdown | Write directly to Transcripts/ |

The transcript processing skill (see [samples/skill_process_transcript.md](../samples/skill_process_transcript.md)) handles extraction regardless of source format and writes to whichever backend your CLAUDE.md points it at.

---

## Multi-Project Architecture

If you manage multiple client engagements, you can share one Airtable base across projects while keeping each project's local files isolated.

```
Airtable (shared base)
├── Tasks   (filtered by Project_Record_ID)
├── Decisions
├── Parking Lot
└── ...

Local filesystem:
├── ClientA/   ← own git repo, own CLAUDE.md, points at Project_Record_ID = recAAA
├── ClientB/   ← own git repo, own CLAUDE.md, points at Project_Record_ID = recBBB
└── ClientC/   ← own git repo, own CLAUDE.md, points at Project_Record_ID = recCCC
```

**Key design decisions:**

1. **One Airtable base, many projects:** every record has a `Project` (linked record) field that scopes queries. Filters in Softr ensure each client only sees their own project.
2. **Separate git repos per project:** each engagement has its own directory, CLAUDE.md, and reference docs. Keeps client data isolated and makes archiving easy.
3. **Shared MCP, scoped operations:** the same MCP server serves all projects. Each project's CLAUDE.md records its own `Project_Record_ID` so Claude scopes every query to that project.
4. **Shared skills and templates:** can live in a shared directory and be copied (or symlinked) into each project.

**Why separate git repos matter:** client confidentiality. You don't want Client A's data in the same git history as Client B's. Separate repos also let you archive completed engagements cleanly.

---

## Sticking With Markdown

If you're trying to decide whether to take the Airtable path, lean toward staying with markdown if:

- You're the only person tracking the project
- Stakeholders are comfortable reviewing markdown files or git diffs
- The engagement is short (< 2 months)
- You don't need a client-facing portal
- You don't have multiple writers (you, your team, your client) all updating the same data

Markdown is simpler, has fewer moving parts, doesn't require a Node.js install or an Airtable account, and gives you free version history via git. Adopt the Airtable path when the value of having a portal, multi-writer collaboration, or filtered dashboards exceeds the operational cost of running an external service.

---

Next: [08 - Operating the System](08_Operating_the_System.md)
