#!/usr/bin/env node
/**
 * FKABLE — Asset Gate (PreToolUse: Write|Edit)
 *
 * Blocks components that reference images that don't exist yet.
 * Checks for asset paths in .tsx file content and verifies they exist on disk.
 * No-op if .fkable/ doesn't exist.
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

    // No-op if .fkable/ doesn't exist
    if (!fs.existsSync(fkableDir)) {
      process.stdout.write(data);
      process.exit(0);
    }

    const filePath = String(input.tool_input?.file_path || '');

    // Only check .tsx files
    if (!filePath.endsWith('.tsx')) {
      process.stdout.write(data);
      process.exit(0);
    }

    // Get the content being written/edited
    const toolName = String(input.tool_name || '');
    let content = '';
    if (toolName === 'Write') {
      content = String(input.tool_input?.content || '');
    } else if (toolName === 'Edit') {
      content = String(input.tool_input?.new_string || '');
    }

    if (!content) {
      process.stdout.write(data);
      process.exit(0);
    }

    // Patterns to detect asset references
    const assetPatterns = [
      /from\s+['"]@\/assets\/([^'"]+)['"]/g,
      /from\s+['"]\/assets\/([^'"]+)['"]/g,
      /src=['"]\/assets\/([^'"]+)['"]/g,
      /src=['"]\/public\/([^'"]+)['"]/g,
      /from\s+['"]\/public\/([^'"]+)['"]/g,
    ];

    const missingPaths = [];

    for (const pattern of assetPatterns) {
      let match;
      while ((match = pattern.exec(content)) !== null) {
        const referencedFile = match[1];
        let resolvedPath;

        // Determine how to resolve the path
        if (match[0].includes('@/assets/')) {
          // @/assets/ maps to src/assets/ or assets/ in cwd
          resolvedPath = path.join(cwd, 'src', 'assets', referencedFile);
          if (!fs.existsSync(resolvedPath)) {
            resolvedPath = path.join(cwd, 'assets', referencedFile);
          }
        } else if (match[0].includes('/public/')) {
          // /public/ maps to public/ in cwd
          resolvedPath = path.join(cwd, 'public', referencedFile);
        } else if (match[0].includes('/assets/')) {
          // /assets/ could be public/assets/ or src/assets/
          resolvedPath = path.join(cwd, 'public', 'assets', referencedFile);
          if (!fs.existsSync(resolvedPath)) {
            resolvedPath = path.join(cwd, 'src', 'assets', referencedFile);
          }
          if (!fs.existsSync(resolvedPath)) {
            resolvedPath = path.join(cwd, 'assets', referencedFile);
          }
        }

        if (resolvedPath && !fs.existsSync(resolvedPath)) {
          // Build a clean display path
          const displayPath = path.relative(cwd, resolvedPath);
          if (!missingPaths.includes(displayPath)) {
            missingPaths.push(displayPath);
          }
        }
      }
    }

    if (missingPaths.length > 0) {
      const msg = JSON.stringify({
        systemMessage: `[FKABLE ASSET GATE] Component references ${missingPaths[0]} but it doesn't exist. Generate images (Phase 3) before writing components that use them.`
      });
      process.stdout.write(msg);
      process.exit(2);
    }

    // All referenced files exist or no references found
    process.stdout.write(data);
    process.exit(0);
  } catch {
    process.stdout.write(data || '{}');
    process.exit(0);
  }
});
