#!/usr/bin/env bash
# fkable uninstaller — removes hooks and symlink
set -euo pipefail

SKILL_DIR="$HOME/.claude/skills/fkable"
HOOKS_FILE="$HOME/.claude/hooks/hooks.json"

RED='\033[0;31m'
GREEN='\033[0;32m'
NC='\033[0m'

echo "Uninstalling fkable..."

# 1. Remove hooks from hooks.json
if [ -f "$HOOKS_FILE" ] && command -v jq &> /dev/null; then
  for lifecycle in PreToolUse PostToolUse PreCompact Stop; do
    jq ".hooks.${lifecycle} = [.hooks.${lifecycle}[]? | select(.description | startswith(\"FKABLE:\") | not)]" \
      "$HOOKS_FILE" > "${HOOKS_FILE}.tmp" && mv "${HOOKS_FILE}.tmp" "$HOOKS_FILE"
  done
  echo -e "  ${GREEN}✓${NC} Hooks removed from hooks.json"
else
  echo -e "  ${RED}!${NC} Could not remove hooks (jq not found or hooks.json missing)"
fi

# 2. Remove symlink
if [ -L "$SKILL_DIR" ]; then
  rm "$SKILL_DIR"
  echo -e "  ${GREEN}✓${NC} Symlink removed"
elif [ -d "$SKILL_DIR" ]; then
  echo -e "  ${RED}!${NC} $SKILL_DIR is a directory, not a symlink. Remove manually if needed."
fi

echo ""
echo -e "${GREEN}fkable uninstalled.${NC}"
