/* Stop hook: if deployed files changed (uncommitted) but sw.js VERSION did not, ask Claude to bump it.
 * Fires at most once per stop (stop_hook_active guard), so it never loops. */
'use strict';
const { execFileSync } = require('child_process');
const path = require('path');

let input = '';
process.stdin.on('data', d => (input += d));
process.stdin.on('end', () => {
  let payload = {};
  try { payload = JSON.parse(input || '{}'); } catch (_) {}
  if (payload.stop_hook_active) return;

  const root = process.env.CLAUDE_PROJECT_DIR || path.resolve(__dirname, '..', '..');
  const git = args => execFileSync('git', ['-C', root, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  let files;
  try {
    files = (git(['diff', 'HEAD', '--name-only']) + git(['ls-files', '--others', '--exclude-standard']))
      .split('\n').map(s => s.trim()).filter(Boolean);
  } catch (_) { return; }

  // Not deployed (see deploy.ps1 excludes) or not user-facing.
  const ignored = f => /^(\.claude|tests|tools|!WORTS)\//.test(f) || /\.md$/i.test(f) ||
    /^(\.gitignore|\.env|deploy\.(ps1|cmd)|LICENSE|CLAUDE\.md|sw\.js)$/.test(f);
  const deployed = [...new Set(files)].filter(f => !ignored(f));
  if (!deployed.length) return;

  let swDiff = '';
  try { swDiff = git(['diff', 'HEAD', '--', 'sw.js']); } catch (_) {}
  if (/^\+.*VERSION\s*=/m.test(swDiff)) return;

  const list = deployed.slice(0, 8).join(', ') + (deployed.length > 8 ? ` … (+${deployed.length - 8})` : '');
  process.stdout.write(JSON.stringify({
    decision: 'block',
    reason: `Deployed files changed (${list}) but VERSION in sw.js was not bumped. ` +
      'Read the current VERSION in sw.js, bump it by 1, and use "(SW vNNN)" in the commit message. ' +
      'If this change intentionally needs no bump (work in progress), say so and stop.'
  }));
});
