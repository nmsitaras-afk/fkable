#!/usr/bin/env node
/**
 * FKABLE — Completion Guard (Stop hook)
 *
 * BLOCKS stopping if:
 * - Unchecked steps remain in todo.md
 * - Completed steps missing observations
 * - No ## Completed: section
 * - Model responded with text but no tool calls
 *
 * This prevents premature "I'm done" declarations.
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

    const todoPath = path.join(fkableDir, 'todo.md');

    if (!fs.existsSync(todoPath)) {
      process.stdout.write(data);
      process.exit(0);
    }

    const todo = fs.readFileSync(todoPath, 'utf8');

    const uncheckedSteps = (todo.match(/^- \[ \] /gm) || []).length;
    const checkedSteps = (todo.match(/^- \[x\] /gm) || []).length;
    const totalSteps = uncheckedSteps + checkedSteps;
    const hasCompletedSection = /^## Completed:/m.test(todo);

    // Check for empty observations
    const checkedBlocks = todo.split(/^- \[x\]/m).slice(1);
    let emptyObservations = 0;
    for (const block of checkedBlocks) {
      const nextStep = block.indexOf('- [');
      const stepBlock = nextStep >= 0 ? block.substring(0, nextStep) : block;
      if (!/Observation:\s*\S/.test(stepBlock)) {
        emptyObservations++;
      }
    }

    // Check action tracker
    const actedPath = path.join(fkableDir, '.acted');
    const didAct = fs.existsSync(actedPath);
    if (didAct) {
      try { fs.unlinkSync(actedPath); } catch { /* ignore */ }
    }

    const warnings = [];
    let mustBlock = false;

    if (!didAct && uncheckedSteps > 0 && !hasCompletedSection) {
      warnings.push('You responded without executing any tools. Every response MUST advance the build.');
      mustBlock = true;
    }

    if (uncheckedSteps > 0 && !hasCompletedSection) {
      warnings.push(`${uncheckedSteps}/${totalSteps} steps still unchecked.`);
      mustBlock = true;
    }

    if (emptyObservations > 0) {
      warnings.push(`${emptyObservations} completed step(s) missing observations. Log what actually happened.`);
    }

    if (totalSteps > 0 && uncheckedSteps === 0 && !hasCompletedSection) {
      warnings.push('All steps checked but "## Completed:" section missing. Run the final verification gate.');
    }

    if (warnings.length > 0) {
      const msg = JSON.stringify({
        systemMessage: `[FKABLE GUARD] Do not stop. ${warnings.join(' ')} Re-read .fkable/todo.md and continue executing.`
      });
      process.stdout.write(msg);
      if (mustBlock) {
        process.exit(2);
      }
      process.exit(0);
    }

    process.stdout.write(data);
    process.exit(0);
  } catch {
    process.stdout.write(data || '{}');
    process.exit(0);
  }
});
