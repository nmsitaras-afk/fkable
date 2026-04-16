#!/usr/bin/env node
/**
 * FKABLE — Pre-Compact State Saver (PreCompact)
 *
 * Before context compaction, injects reminder of which .fkable/ files
 * exist and current step. After compaction, MUST re-read to recover.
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

    const artifacts = [];
    for (const f of ['context.md', 'plan.md', 'todo.md', 'enhanced-prompt.md', 'design-language.md', 'image-prompts.md', 'research.md']) {
      if (fs.existsSync(path.join(fkableDir, f))) artifacts.push(f);
    }

    if (artifacts.length === 0) {
      process.stdout.write(data);
      process.exit(0);
    }

    let currentStep = 'unknown';
    const todoPath = path.join(fkableDir, 'todo.md');
    if (fs.existsSync(todoPath)) {
      try {
        const todo = fs.readFileSync(todoPath, 'utf8');
        const match = todo.match(/- \[ \] \*\*([^*]+)\*\*.*?← CURRENT/);
        if (match) currentStep = match[1].trim();
        else {
          const firstUnchecked = todo.match(/- \[ \] \*\*([^*]+)\*\*/);
          if (firstUnchecked) currentStep = firstUnchecked[1].trim();
        }
      } catch { /* ignore */ }
    }

    const msg = JSON.stringify({
      systemMessage: `[FKABLE] Context compacting. You are in a FKABLE build session. After compaction, re-read: ${artifacts.map(a => '.fkable/' + a).join(', ')}. Current step: ${currentStep}. Do NOT rely on memory.`
    });
    process.stdout.write(msg);
    process.exit(0);
  } catch {
    process.stdout.write(data || '{}');
    process.exit(0);
  }
});
