#!/usr/bin/env node
/**
 * FKABLE — Phase Gate (PreToolUse: Edit|Write|Bash)
 *
 * Enforces phase ordering:
 * - Can't edit project files without context.md (Phase 0 incomplete)
 * - Can't edit project files without plan.md (Phase 1 incomplete)
 * - Can't edit project files without todo.md (Phase 2 not started)
 *
 * Edits to .fkable/ files are always allowed.
 * If .fkable/ directory doesn't exist, hook is a no-op.
 */

'use strict';

const fs = require('fs');
const path = require('path');

const MAX_STDIN = 512 * 1024;
let data = '';

process.stdin.setEncoding('utf8');
process.stdin.on('data', c => {
  if (data.length < MAX_STDIN) data += c.substring(0, MAX_STDIN - data.length);
});

process.stdin.on('end', () => {
  try {
    const input = JSON.parse(data);
    const filePath = String(input.tool_input?.file_path || '');

    const cwd = process.cwd();
    const fkableDir = path.join(cwd, '.fkable');

    // Not in fkable mode — skip
    if (!fs.existsSync(fkableDir)) {
      process.stdout.write(data);
      process.exit(0);
    }

    // Editing .fkable/ files is always OK
    if (filePath.includes('.fkable/') || filePath.includes('.fkable\\')) {
      process.stdout.write(data);
      process.exit(0);
    }

    // For Bash: only gate commands that write files
    const toolName = String(input.tool_name || '');
    if (toolName === 'Bash') {
      const command = String(input.tool_input?.command || '');
      const readOnlyPatterns = [
        /^\s*(ls|cat|head|tail|wc|file|stat|find|grep|rg|ag|git\s+(status|log|diff|show|branch|remote|tag|stash\s+list)|pwd|echo|which|type|man|env|printenv|node\s+-e|npm\s+run\s+build|npm\s+run\s+dev|npx\s+playwright)/,
        /^\s*(cd|pushd|popd)\b/,
        /ffmpeg/,
        /curl.*generativelanguage/,
        /npx\s+create-next-app/,
        /npx\s+@gsap/,
      ];
      const isReadOnly = readOnlyPatterns.some(p => p.test(command));
      if (isReadOnly) {
        process.stdout.write(data);
        process.exit(0);
      }
    }

    // Check phase gates
    const contextExists = fs.existsSync(path.join(fkableDir, 'context.md'));
    const planExists = fs.existsSync(path.join(fkableDir, 'plan.md'));
    const todoExists = fs.existsSync(path.join(fkableDir, 'todo.md'));

    if (!contextExists) {
      const msg = JSON.stringify({
        systemMessage: '[FKABLE GATE] Phase 0 incomplete: .fkable/context.md does not exist. Gather context first.'
      });
      process.stdout.write(msg);
      process.exit(2);
    }

    if (!planExists) {
      const msg = JSON.stringify({
        systemMessage: '[FKABLE GATE] Phase 1 incomplete: .fkable/plan.md does not exist. Write the plan first (no user approval needed — just write it and go).'
      });
      process.stdout.write(msg);
      process.exit(2);
    }

    if (!todoExists) {
      const msg = JSON.stringify({
        systemMessage: '[FKABLE GATE] Phase 2 not started: .fkable/todo.md does not exist. Create todo.md from the plan, then execute.'
      });
      process.stdout.write(msg);
      process.exit(2);
    }

    process.stdout.write(data);
    process.exit(0);
  } catch {
    process.stdout.write(data || '{}');
    process.exit(0);
  }
});
