#!/usr/bin/env bash
# fkable installer — symlinks skill + registers hooks in Claude Code
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILL_DIR="$HOME/.claude/skills/fkable"
HOOKS_FILE="$HOME/.claude/hooks/hooks.json"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${GREEN}fkable${NC} — Premium Landing Page Builder"
echo "Installing..."

# 1. Check prerequisites
if ! command -v node &> /dev/null; then
  echo -e "${RED}Error: Node.js is required for hooks. Install it first.${NC}"
  exit 1
fi

if ! command -v jq &> /dev/null; then
  echo -e "${RED}Error: jq is required for hook registration. Install with: brew install jq${NC}"
  exit 1
fi

# 2. Check API keys
if [ -z "${GEMINI_API_KEY:-}" ]; then
  echo -e "${YELLOW}Warning: GEMINI_API_KEY not set. Image generation (Phase 3) requires it.${NC}"
  echo "  Set it in ~/.zshenv: export GEMINI_API_KEY=your_key"
fi

# 3. Create symlink (skip if already installed at this path)
if [ "$SCRIPT_DIR" != "$SKILL_DIR" ]; then
  mkdir -p "$HOME/.claude/skills"
  if [ -L "$SKILL_DIR" ]; then
    rm "$SKILL_DIR"
  fi
  ln -sf "$SCRIPT_DIR" "$SKILL_DIR"
  echo -e "  ${GREEN}✓${NC} Symlinked to $SKILL_DIR"
else
  echo -e "  ${GREEN}✓${NC} Already at $SKILL_DIR"
fi

# 4. Make hooks executable
chmod +x "$SCRIPT_DIR"/hooks/*.js
echo -e "  ${GREEN}✓${NC} Hooks made executable"

# 5. Register hooks in hooks.json
mkdir -p "$HOME/.claude/hooks"
if [ ! -f "$HOOKS_FILE" ]; then
  echo '{"hooks":{}}' > "$HOOKS_FILE"
fi

# Hook definitions to register (^ delimited: lifecycle^matcher^script^timeout^description)
HOOKS=(
  'PreToolUse^Edit|Write|MultiEdit|Bash^fkable-phase-gate.js^5^FKABLE: Block file modifications until context.md, plan.md, and todo.md exist in .fkable/'
  'PreToolUse^Edit^fkable-reread-enforcer.js^5^FKABLE: Block edits to files not recently Read'
  'PreToolUse^Write|Edit^fkable-design-gate.js^5^FKABLE: Block component creation until design-language.md exists'
  'PreToolUse^Write|Edit^fkable-asset-gate.js^5^FKABLE: Block components referencing missing image assets'
  'PostToolUse^Edit|Write|Bash^fkable-observation-enforcer.js^5^FKABLE: Remind to log observations to todo.md'
  'PostToolUse^*^fkable-action-tracker.js^3^FKABLE: Mark that a tool call was made this turn'
  'PostToolUse^Read^fkable-read-tracker.js^5^FKABLE: Track Read calls for re-read enforcer'
  'PreCompact^*^fkable-pre-compact.js^5^FKABLE: Before compaction, remind to re-read .fkable/ files'
  'Stop^*^fkable-completion-guard.js^5^FKABLE: Prevent premature completion'
)

for hook_def in "${HOOKS[@]}"; do
  IFS='^' read -r lifecycle matcher script timeout desc <<< "$hook_def"

  # Check if this hook is already registered
  if jq -e ".hooks.${lifecycle}[]? | select(.description == \"${desc}\")" "$HOOKS_FILE" > /dev/null 2>&1; then
    continue
  fi

  # Determine if async (action-tracker only)
  async_flag="false"
  if [[ "$script" == *"action-tracker"* ]]; then
    async_flag="true"
  fi

  # Build hook entry
  hook_entry=$(cat <<ENTRY
{
  "matcher": "$matcher",
  "hooks": [{
    "type": "command",
    "command": "node \"\$HOME/.claude/skills/fkable/hooks/$script\"",
    "timeout": $timeout
  }],
  "description": "$desc"
}
ENTRY
)

  # Add async flag if needed
  if [ "$async_flag" = "true" ]; then
    hook_entry=$(echo "$hook_entry" | jq '.hooks[0].async = true')
  fi

  # Append to the lifecycle array
  jq --argjson entry "$hook_entry" \
    ".hooks.${lifecycle} = (.hooks.${lifecycle} // []) + [\$entry]" \
    "$HOOKS_FILE" > "${HOOKS_FILE}.tmp" && mv "${HOOKS_FILE}.tmp" "$HOOKS_FILE"
done

echo -e "  ${GREEN}✓${NC} Hooks registered in hooks.json"

echo ""
echo -e "${GREEN}fkable installed successfully.${NC}"
echo ""
echo "Usage: Type /fkable in Claude Code to activate."
echo "Prerequisites:"
echo "  - GEMINI_API_KEY in env (for image generation)"
echo "  - fal.ai MCP configured (optional, for video generation)"
echo ""
echo "To uninstall: bash $SCRIPT_DIR/uninstall.sh"
