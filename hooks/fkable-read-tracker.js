#!/usr/bin/env node
/**
 * FKABLE — Read Tracker (PostToolUse: Read)
 *
 * Logs every Read call to .fkable/.reads for the re-read enforcer.
 * Format: timestamp\tfile_path per line. Truncates to last 100 entries.
 */

'use strict';

const fs = require('fs');
const path = require('path');

const MAX_STDIN = 512 * 1024;
const MAX_ENTRIES = 100;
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
    if (!filePath) {
      process.stdout.write(data);
      process.exit(0);
    }

    const readsPath = path.join(fkableDir, '.reads');
    const resolvedFilePath = path.resolve(filePath);
    const entry = `${Date.now()}\t${resolvedFilePath}\n`;

    try {
      let existing = '';
      if (fs.existsSync(readsPath)) {
        existing = fs.readFileSync(readsPath, 'utf8');
      }
      const lines = existing.trim().split('\n').filter(Boolean);
      const trimmed = lines.slice(-(MAX_ENTRIES - 1));
      trimmed.push(entry.trim());
      fs.writeFileSync(readsPath, trimmed.join('\n') + '\n');
    } catch {
      try {
        fs.appendFileSync(readsPath, entry);
      } catch { /* give up silently */ }
    }

    process.stdout.write(data);
    process.exit(0);
  } catch {
    process.stdout.write(data || '{}');
    process.exit(0);
  }
});
