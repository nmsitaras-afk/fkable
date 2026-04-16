#!/usr/bin/env node
/**
 * FKABLE — Re-Read Enforcer (PreToolUse: Edit)
 *
 * BLOCKS edits to any file not Read in this session.
 * Prevents the #1 hallucination vector: editing from stale context.
 * Works with fkable-read-tracker.js which logs reads to .fkable/.reads.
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

    if (filePath.includes('.fkable/') || filePath.includes('.fkable\\')) {
      process.stdout.write(data);
      process.exit(0);
    }

    if (!filePath) {
      process.stdout.write(data);
      process.exit(0);
    }

    const readsPath = path.join(fkableDir, '.reads');
    let recentlyRead = false;

    if (fs.existsSync(readsPath)) {
      try {
        const reads = fs.readFileSync(readsPath, 'utf8');
        const normalizedTarget = path.resolve(filePath);
        const lines = reads.trim().split('\n');
        for (const line of lines) {
          const readPath = line.split('\t')[1];
          if (readPath && path.resolve(readPath) === normalizedTarget) {
            recentlyRead = true;
            break;
          }
        }
      } catch { /* warn anyway */ }
    }

    if (!recentlyRead) {
      const msg = JSON.stringify({
        systemMessage: `[FKABLE] You are about to edit ${path.basename(filePath)} but it has NOT been read in this session. Read the file first to avoid editing from stale context.`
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
