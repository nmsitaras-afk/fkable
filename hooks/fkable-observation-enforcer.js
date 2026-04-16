#!/usr/bin/env node
/**
 * FKABLE — Observation Enforcer (PostToolUse: Edit|Write|Bash)
 *
 * After every state-modifying tool call, injects a reminder to log
 * the observation to .fkable/todo.md. Skips .fkable/ edits and
 * read-only commands.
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
    const cwd = process.cwd();
    const fkableDir = path.join(cwd, '.fkable');

    if (!fs.existsSync(fkableDir)) {
      process.stdout.write(data);
      process.exit(0);
    }

    const filePath = String(input.tool_input?.file_path || '');
    const command = String(input.tool_input?.command || '');

    const isFkableFile = filePath.includes('.fkable/') || filePath.includes('.fkable\\');
    const isFkableCommand = command.includes('.fkable/') || command.includes('.fkable\\');

    if (isFkableFile || isFkableCommand) {
      process.stdout.write(data);
      process.exit(0);
    }

    const toolName = String(input.tool_name || '');
    if (toolName === 'Bash') {
      const readOnlyPatterns = [
        /^\s*(ls|cat|head|tail|wc|file|stat|find|grep|rg|ag|git\s+(status|log|diff|show|branch|remote|tag|stash\s+list)|pwd|echo|which|type|man|env|printenv|node\s+-e|npm\s+run\s+(build|dev)|npx\s+playwright)/,
        /^\s*(cd|pushd|popd)\b/,
        /ffmpeg/,
        /curl.*generativelanguage/,
        /npx\s+create-next-app/,
        /npx\s+@gsap/,
      ];
      if (readOnlyPatterns.some(p => p.test(command))) {
        process.stdout.write(data);
        process.exit(0);
      }
    }

    const todoPath = path.join(fkableDir, 'todo.md');
    if (!fs.existsSync(todoPath)) {
      process.stdout.write(data);
      process.exit(0);
    }

    let currentStep = '';
    try {
      const todo = fs.readFileSync(todoPath, 'utf8');
      const currentMatch = todo.match(/- \[ \] \*\*([^*]+)\*\*.*?← CURRENT/);
      if (currentMatch) {
        currentStep = ` Current step: ${currentMatch[1].trim()}.`;
      }
    } catch { /* still send reminder */ }

    const msg = JSON.stringify({
      systemMessage: `[FKABLE] Tool executed on project file. Log observation to .fkable/todo.md before proceeding.${currentStep}`
    });
    process.stdout.write(msg);
    process.exit(0);
  } catch {
    process.stdout.write(data || '{}');
    process.exit(0);
  }
});
