#!/usr/bin/env node
/**
 * FKABLE — Design Gate (PreToolUse: Write|Edit)
 *
 * Blocks creation of component files until design language is extracted.
 * .fkable/design-language.md must exist before writing components.
 * Config files and .fkable/ files are always allowed.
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

    // .fkable/ files are always allowed
    if (filePath.includes('.fkable/') || filePath.includes('.fkable\\')) {
      process.stdout.write(data);
      process.exit(0);
    }

    // Allow config files
    const basename = path.basename(filePath);
    const configPatterns = [
      /^next\.config\./,
      /^package\.json$/,
      /^tsconfig\./,
      /^tailwind\.config\./,
      /^postcss\.config\./,
    ];
    if (configPatterns.some(p => p.test(basename))) {
      process.stdout.write(data);
      process.exit(0);
    }

    // Allow globals.css only if in project root
    if (basename === 'globals.css') {
      const fileDir = path.dirname(path.resolve(filePath));
      if (fileDir === path.resolve(cwd)) {
        process.stdout.write(data);
        process.exit(0);
      }
    }

    // Check if file matches blocked patterns
    const relativePath = path.relative(cwd, path.resolve(filePath));
    const blockedPatterns = [
      /^src\/.*\.tsx$/,
      /^src\/.*\.ts$/,
      /^src\/.*\.css$/,
      /^app\/.*\.tsx$/,
      /^app\/.*\.css$/,
    ];

    const isBlocked = blockedPatterns.some(p => p.test(relativePath));

    // If file doesn't match blocked patterns, allow it
    if (!isBlocked) {
      process.stdout.write(data);
      process.exit(0);
    }

    // Gate check: design-language.md must exist
    const designLanguagePath = path.join(fkableDir, 'design-language.md');
    if (!fs.existsSync(designLanguagePath)) {
      const msg = JSON.stringify({
        systemMessage: '[FKABLE DESIGN GATE] Design language not yet extracted. Complete Phase 1-2 first. .fkable/design-language.md must exist before writing components.'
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
