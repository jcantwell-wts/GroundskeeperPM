#!/usr/bin/env bash
#
# Groundskeeper setup — bootstrap a new project from the templates.
#
# Usage:
#   ./setup.sh                      # interactive, prompts for everything
#   ./setup.sh MyProject            # uses MyProject as directory + project name
#   ./setup.sh /path/to/MyProject   # uses absolute path; basename is project name
#
# Run from anywhere — the script locates templates relative to its own location.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TEMPLATES_DIR="$SCRIPT_DIR/templates"

if [[ ! -d "$TEMPLATES_DIR" ]]; then
  echo "ERROR: templates/ not found at $TEMPLATES_DIR" >&2
  echo "Run setup.sh from inside the Groundskeeper repo (or via its absolute path)." >&2
  exit 1
fi

# ---- Prompts ---------------------------------------------------------------

ask() {
  # ask "Question" "default" → echoes the answer
  local prompt="$1"
  local default="${2:-}"
  local answer
  if [[ -n "$default" ]]; then
    read -r -p "$prompt [$default]: " answer
    echo "${answer:-$default}"
  else
    read -r -p "$prompt: " answer
    echo "$answer"
  fi
}

ask_yes_no() {
  # ask_yes_no "Question" "y|n" → returns 0 for yes, 1 for no
  local prompt="$1"
  local default="${2:-y}"
  local answer
  read -r -p "$prompt [$default]: " answer
  answer="${answer:-$default}"
  [[ "$answer" =~ ^[Yy]$ ]]
}

# Project destination
if [[ $# -ge 1 ]]; then
  DEST_INPUT="$1"
else
  DEST_INPUT="$(ask "Project directory (relative or absolute)")"
  if [[ -z "$DEST_INPUT" ]]; then
    echo "ERROR: project directory is required." >&2
    exit 1
  fi
fi

# Resolve destination and project name
if [[ "$DEST_INPUT" = /* ]]; then
  DEST="$DEST_INPUT"
else
  DEST="$(pwd)/$DEST_INPUT"
fi
PROJECT_NAME="$(basename "$DEST")"

if [[ -e "$DEST" ]]; then
  echo "ERROR: $DEST already exists. Choose a fresh path." >&2
  exit 1
fi

echo ""
echo "Setting up project: $PROJECT_NAME"
echo "Destination:        $DEST"
echo ""

# Customization prompts
CLIENT_NAME="$(ask "Client name (display only)" "$PROJECT_NAME")"
CONSULTANT="$(ask "Consultant / team name" "")"
ENGAGEMENT="$(ask "Engagement type (e.g., Fractional CTO, Migration)" "")"
KICKOFF="$(ask "Project kickoff date (YYYY-MM-DD)" "$(date +%Y-%m-%d)")"

echo ""
echo "Path (see Chapter 01 of the guide for details):"
echo "  1) Markdown  — all data in local markdown files, no external tool"
echo "  2) Airtable  — structured data in Airtable, narrative docs in markdown"
ARCH_CHOICE="$(ask "Choose path [1-2]" "1")"
case "$ARCH_CHOICE" in
  1) ARCH="Markdown" ;;
  2) ARCH="Airtable" ;;
  *) echo "ERROR: invalid path choice." >&2; exit 1 ;;
esac

INCLUDE_MILESTONES=n
INCLUDE_UPDATES=n
INCLUDE_INVOICES=n
if [[ "$ARCH" == "Markdown" ]]; then
  echo ""
  echo "Optional tracking files (recommend skipping until you need them):"
  ask_yes_no "  Include Milestones.md (phase tracking)?" "n" && INCLUDE_MILESTONES=y
  ask_yes_no "  Include Project_Updates.md (weekly status)?" "n" && INCLUDE_UPDATES=y
  ask_yes_no "  Include Invoices.md (billing tracker)?" "n" && INCLUDE_INVOICES=y
fi

echo ""
GIT_INIT=n
ask_yes_no "Run 'git init' and create initial commit?" "y" && GIT_INIT=y

echo ""
echo "Creating $DEST..."

# ---- Build directory tree --------------------------------------------------

mkdir -p "$DEST"/{SharedDocs,Notes/Processed,Notes/Archive,Transcripts/Processed,Transcripts/Archive,.claude/reference,.claude/skills,.claude/processes}

# ---- Substitution helper ---------------------------------------------------

# Escape a string for safe use as the replacement side of a sed s|...|...|
sed_escape() {
  printf '%s' "$1" | sed -e 's/[\&|]/\\&/g' -e 's/$/\\/' -e '$s/\\$//'
}

TODAY="$(date +%Y-%m-%d)"

substitute() {
  # substitute SOURCE DEST  — copies SOURCE to DEST applying substitutions.
  local src="$1"
  local dst="$2"
  sed \
    -e "s|\[Project Name\]|$(sed_escape "$PROJECT_NAME")|g" \
    -e "s|\[Client Name\]|$(sed_escape "$CLIENT_NAME")|g" \
    -e "s|\[Your Name / Team Name\]|$(sed_escape "$CONSULTANT")|g" \
    -e "s|\[Your name or team\]|$(sed_escape "$CONSULTANT")|g" \
    -e "s|\[Engagement type\]|$(sed_escape "$ENGAGEMENT")|g" \
    -e "s|\[Brief description — e.g., \"Fractional CTO\", \"Platform Migration\", \"Process Automation\"\]|$(sed_escape "$ENGAGEMENT")|g" \
    -e "1,5s|\*\*Last Updated:\*\* \[YYYY-MM-DD\]|**Last Updated:** $TODAY|" \
    -e "s|\*\*Project Kickoff:\*\* \[Date\]|**Project Kickoff:** $KICKOFF|" \
    -e "s|\[YYYY-MM-DD\]|$TODAY|g" \
    "$src" > "$dst"
}

# ---- Core files ------------------------------------------------------------

# CLAUDE.md and Master_Project_Doc.md are written for both paths.
substitute "$TEMPLATES_DIR/CLAUDE_md_Template.md"        "$DEST/CLAUDE.md"
substitute "$TEMPLATES_DIR/Master_Project_Doc_Template.md" "$DEST/Master_Project_Doc.md"

# Tracking templates only on the Markdown path — on the Airtable path
# these tables live in Airtable, not as local files.
if [[ "$ARCH" == "Markdown" ]]; then
  substitute "$TEMPLATES_DIR/ActionItems_Template.md"      "$DEST/ActionItems.md"
  substitute "$TEMPLATES_DIR/DecisionLog_Template.md"      "$DEST/DecisionLog.md"
  substitute "$TEMPLATES_DIR/ParkingLot_Template.md"       "$DEST/ParkingLot.md"
  substitute "$TEMPLATES_DIR/ScopeCreep_Template.md"       "$DEST/ScopeCreep.md"
  substitute "$TEMPLATES_DIR/MeetingLog_Template.md"       "$DEST/MeetingLog.md"
fi

# ---- Optional tracking files (Markdown path only) --------------------------

[[ "$INCLUDE_MILESTONES" == "y" ]] && substitute "$TEMPLATES_DIR/Milestones_Template.md"      "$DEST/Milestones.md"
[[ "$INCLUDE_UPDATES" == "y" ]]    && substitute "$TEMPLATES_DIR/Project_Updates_Template.md" "$DEST/Project_Updates.md"
[[ "$INCLUDE_INVOICES" == "y" ]]   && substitute "$TEMPLATES_DIR/Invoices_Template.md"        "$DEST/Invoices.md"

# ---- Project .gitignore ----------------------------------------------------

cat > "$DEST/.gitignore" <<'EOF'
# macOS
.DS_Store

# Editor
*.swp
*.swo
*~
.idea/
.vscode/

# Environment
.env
.env.*

# Local-only working notes
SCRATCH.md
EOF

# ---- Drop a note about the architecture choice in CLAUDE.md ---------------

# Insert a one-line architecture marker right after the "Last Updated" line.
ARCH_LINE="**Architecture:** $ARCH"
# Use a temp file to keep BSD/GNU sed compatibility
tmp="$(mktemp)"
awk -v line="$ARCH_LINE" '
  /^\*\*Last Updated:\*\*/ && !done { print; print ""; print line; done=1; next }
  { print }
' "$DEST/CLAUDE.md" > "$tmp" && mv "$tmp" "$DEST/CLAUDE.md"

# ---- Optional git init ----------------------------------------------------

if [[ "$GIT_INIT" == "y" ]]; then
  ( cd "$DEST" && git init -q && git add -A && git commit -q -m "Initial project setup ($PROJECT_NAME)" )
fi

# ---- Done -----------------------------------------------------------------

echo ""
echo "Done. Created $DEST"
echo ""
echo "Next steps:"
echo "  1. cd \"$DEST\""
echo "  2. Open CLAUDE.md and fill in the remaining placeholders (Reference Documents,"
echo "     Working Principles, Key IDs)."
NEXT_STEP=3
if [[ "$GIT_INIT" != "y" ]]; then
  echo "  $NEXT_STEP. Run 'git init && git add -A && git commit -m \"Initial project setup\"'"
  NEXT_STEP=$((NEXT_STEP + 1))
fi
if [[ "$ARCH" == "Airtable" ]]; then
  echo "  $NEXT_STEP. Set up the bundled MCP — see $SCRIPT_DIR/mcp-airtable/README.md"
  echo "     (npm install, npm run build, configure .env, claude mcp add)"
  echo "     Tracking tables (Action Items, Decisions, Parking Lot, etc.) live in Airtable"
  echo "     — import the CSV templates from mcp-airtable/setup/ into your base."
  NEXT_STEP=$((NEXT_STEP + 1))
fi
echo "  $NEXT_STEP. Open Claude Code (\`claude\`) and start a session."
echo ""
