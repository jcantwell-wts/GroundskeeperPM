# gk-airtable-mcp

A small Model Context Protocol server that gives Claude Code direct CRUD access to an Airtable base laid out for the [Groundskeeper](../) project management system.

If you're on the **markdown-only** path of Groundskeeper, you don't need this — skip the rest of this README. Use this only if you've chosen the **Airtable path** and want Claude to read and write directly to your base.

---

## What It Does

Exposes a small set of typed tools to Claude:

| Tool | Purpose |
|------|---------|
| `airtable_list_records` | Query records from a table with optional filters |
| `airtable_get_record` | Fetch a single record by `Claude_ID` or Airtable record ID |
| `airtable_create_record` | Create a record (stamps `Updated_By_MCP=true`, `Last_Modified_Source="Claude"`) |
| `airtable_update_record` | Update a record by `Claude_ID` (same writer-attribution stamps) |
| `airtable_delete_record` | Delete a record by `Claude_ID` |
| `airtable_get_next_id` | Generate the next sequential `Claude_ID` for a table (next AI-XXX, DEC-XXX, etc.) |
| `airtable_get_project_summary` | Status overview: task rollups, blocked items, milestones, scope-change financials |
| `airtable_get_recent_changes` | Records modified since a given date, regardless of writer |
| `airtable_get_pending_items` | Records where `Updated_By_MCP=false` — i.e., portal/manual edits Claude didn't make |

---

## Prerequisites

- **Node.js 20+**
- **An Airtable account** with a base set up using the schema in [`setup/`](setup/)
- **An Airtable Personal Access Token (PAT)** — create one at [airtable.com/create/tokens](https://airtable.com/create/tokens) with these scopes:
  - `data.records:read`
  - `data.records:write`
  - `schema.bases:read`
- **Claude Code** installed (or another MCP-compatible client)

---

## Install

```bash
cd mcp-airtable
npm install
npm run build
```

---

## Configure

```bash
cp .env.example .env
```

Edit `.env`:

```
AIRTABLE_PAT_KEY=patXXXXXXXXXXXXXX...   # your PAT
AIRTABLE_BASE_ID=appXXXXXXXXXXXXXX      # your base ID
```

Find your base ID by opening the base in Airtable — the URL contains the `app...` segment. Or visit [airtable.com/api](https://airtable.com/api) and pick your base.

---

## Add to Claude Code

```bash
claude mcp add gk-airtable node /absolute/path/to/mcp-airtable/dist/index.js
```

Or add it manually to your Claude Code config (typically `~/.claude.json` or your project's `.claude/settings.json`):

```json
{
  "mcpServers": {
    "gk-airtable": {
      "command": "node",
      "args": ["/absolute/path/to/mcp-airtable/dist/index.js"]
    }
  }
}
```

Verify it's connected:

```bash
claude mcp list
# Should show gk-airtable as connected
```

---

## Set Up Your Airtable Base

The [`setup/`](setup/) folder contains CSV templates with the canonical column structure for each table. To create a fresh base:

1. Create a new base in Airtable
2. For each CSV in `setup/`, use Airtable's **"Import a CSV file"** option (Add new table → Import data → CSV) to create the table with its columns
3. Adjust column field types after import — text columns that should be:
   - **single-select** (`Status`, `Priority`, `Category`, `Classification`, `Disposition`)
   - **date** (`Deadline`, `Date`, `Added_Date`, `Resolved_Date`, `Target Date`, `Meeting_Date`, `Invoiced date`, etc.)
   - **datetime** (`Last_Modified_At`)
   - **checkbox** (`Updated_By_MCP`)
   - **linked record** (`Project`, `Milestone`, `Tasks`, `Superseded_By`, `Related_Decision`, `Related Decisions`, `Related Actions`, `Related Parking Lot`)
4. Add a **`Project_Record_ID`** lookup field to every table that needs project scoping. It should look up the record ID of the linked `Project`. The MCP uses this to filter records to a specific project when the same base hosts multiple engagements.
5. Create the **Projects** table (one row per engagement) and link `Project` fields on the other tables to it.

**Status single-select values** should match the Groundskeeper defaults from [Chapter 04](../guide/04_Building_Tracking_Files.md). The mapping in `src/config.ts` reflects the defaults — update either side if you customize.

---

## Writer Attribution: How `Updated_By_MCP` and `Last_Modified_Source` Work

The MCP stamps two fields on every write:

- **`Updated_By_MCP`** *(checkbox)* — set to `true` on every create/update from this MCP
- **`Last_Modified_Source`** *(single-select: `Claude` / `Softr` / `Other`)* — set to `Claude`

When a human edits a record through your portal (Softr, Retool, Glide) or directly in Airtable, those fields stay at their previous value (or whatever your Airtable automations set them to). This is how `airtable_get_pending_items` finds portal/manual edits — it filters on `NOT({Updated_By_MCP})`.

You'll typically want one or both of these Airtable automations:

- **On record updated**, if `Last_Modified_Source` was set by a non-MCP writer, set `Updated_By_MCP = false`. (Many setups achieve this implicitly — Airtable formulas or write-time defaults can cover it.)
- **On `Updated_By_MCP` change to true**, set `Last_Modified_Source = Claude` (defensive; the MCP already does this).

The exact automation patterns depend on how your portal writes and how you want to surface review states. The simplest viable setup: leave `Updated_By_MCP` defaulting to false, let the MCP set it to true on every write, and use `airtable_get_pending_items` to surface anything still false. After Claude reviews and updates a record, it flips back to true automatically.

---

## Using It in a Session

A typical session-start flow:

```
> Use airtable_get_project_summary for project_id "recXXX..." to show me where we are.

> Use airtable_get_pending_items for that project — what changed in the portal since last time?

> [review changes, update affected records via airtable_update_record]
```

For new items (e.g., processing a meeting transcript):

```
> Get the next Claude_ID for Tasks in project recXXX...
> [Claude calls airtable_get_next_id, then airtable_create_record]
```

---

## Multi-Project Setups

One base can host multiple engagements. Pass `project_id` to every tool that takes one — it's the Airtable record ID of the row in your `Projects` table. The MCP scopes queries through the `Project_Record_ID` lookup field on each record.

For per-project Claude Code sessions, store the project's record ID in that project's `CLAUDE.md`:

```markdown
## Key IDs

| Entity | ID |
|--------|-----|
| **Project:** [Project Name] | `recXXX...` |
```

---

## Customizing

If your Airtable base uses different table or field names, edit [`src/config.ts`](src/config.ts) and rebuild:

```bash
npm run build
```

Then restart Claude Code so it reloads the MCP.

---

## Troubleshooting

**"Missing AIRTABLE_PAT_KEY or AIRTABLE_BASE_ID"** — `.env` not found or not populated. Check the file is in the `mcp-airtable/` directory (not the repo root) and contains both keys.

**"Record not found" on update** — the `Claude_ID` you passed doesn't exist in that table for that project. Check with `airtable_list_records` first.

**Same `Claude_ID` exists in multiple projects** — pass `project_id` to disambiguate. Without it, `findByClaudeId` returns the first match Airtable surfaces, which is non-deterministic across projects.

**Filter formula errors** — usually a field-name mismatch between `src/config.ts` and your Airtable base. Verify by listing records first to see the actual field names being returned.

---

## License

Same as the parent Groundskeeper repo: [MIT](../LICENSE).
