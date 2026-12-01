/* PostToolUse hook (Edit|Write): run `node --check` on edited .js/.cjs files inside the project.
 * A syntax error is reported back to Claude (exit 2) so a broken data file is fixed immediately. */
'use strict';
const { spawnSync } = require('child_process');
const path = require('path');

let input = '';
process.stdin.on('data', d => (input += d));
process.stdin.on('end', () => {
  let payload = {};
  try { payload = JSON.parse(input || '{}'); } catch (_) { return; }
  const ti = payload.tool_input || {};
  const tr = payload.tool_response || {};
  const file = ti.file_path || tr.filePath;
  if (!file || !/\.(c?js)$/i.test(file)) return;

  const root = path.resolve(process.env.CLAUDE_PROJECT_DIR || path.resolve(__dirname, '..', '..'));
  const abs = path.resolve(file);
  if (!abs.toLowerCase().startsWith(root.toLowerCase() + path.sep)) return;

  const r = spawnSync(process.execPath, ['--check', abs], { encoding: 'utf8' });
  if (r.status !== 0) {
    process.stderr.write(`Syntax error in ${path.relative(root, abs)}:\n${(r.stderr || '').trim()}\n`);
    process.exit(2);
  }
});
