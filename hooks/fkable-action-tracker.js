#!/usr/bin/env node
/**
 * FKABLE — Action Tracker (PostToolUse: *)
 *
 * Touches .fkable/.acted after ANY tool call. The completion guard
 * checks this — if absent, the model talked without doing, which is
 * blocked during execution.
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

    const actedPath = path.join(fkableDir, '.acted');
    try {
      fs.writeFileSync(actedPath, `${Date.now()}\t${input.tool_name || 'unknown'}\n`);
    } catch { /* best effort */ }

    process.stdout.write(data);
    process.exit(0);
  } catch {
    process.stdout.write(data || '{}');
    process.exit(0);
  }
});
