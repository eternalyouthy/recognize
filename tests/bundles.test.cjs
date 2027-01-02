/* Run: node tests/bundles.test.cjs
 * tools/build-bundles.cjs: every pack bundle carries every manifest file, byte for byte and in order,
 * the deployed manifest gets GT_BUNDLES, and a second run replaces it instead of appending twice. */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { build, readManifest, MARK } = require('../tools/build-bundles.cjs');

const root = path.resolve(__dirname, '..');
const site = fs.mkdtempSync(path.join(os.tmpdir(), 'recgz-bundles-'));
try {
  const { packs } = readManifest(root);
  const copy = f => { const to = path.join(site, f); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(path.join(root, f), to); };
  copy('data/manifest.js');
  // a made-up known language: a bundle of its own, nothing of it in the pack
  const extra = 'data/i18n/de.xx.js', extraCode = "GT.localize('xx', {});";
  fs.mkdirSync(path.join(site, 'data/i18n'), { recursive: true });
  fs.writeFileSync(path.join(site, extra), extraCode);
  fs.appendFileSync(path.join(site, 'data/manifest.js'), "\nself.GT_KNOW_FILES.de.xx = ['" + extra + "'];\n");
  for (const lang of Object.keys(packs)) for (const f of packs[lang].files) copy((packs[lang].dir || '') + f);

  const hashes = build(site);
  build(site);   // idempotent
  const manifest = fs.readFileSync(path.join(site, 'data/manifest.js'), 'utf8');
  assert.equal(manifest.split(MARK).length, 2, 'GT_BUNDLES must be added exactly once');
  const mctx = { self: {} }; vm.createContext(mctx); vm.runInContext(manifest, mctx);
  assert.deepEqual({ ...mctx.self.GT_BUNDLES }, hashes);

  assert.match(hashes['de.xx'], /^[0-9a-f]{10}$/);
  assert(fs.readFileSync(path.join(site, 'bundles/de.xx.js'), 'utf8').includes(JSON.stringify(extraCode + '\n//# sourceURL=' + extra)));
  assert(!fs.readFileSync(path.join(site, 'bundles/de.js'), 'utf8').includes(extra));

  for (const lang of Object.keys(packs)) {
    assert.match(hashes[lang], /^[0-9a-f]{10}$/);
    const files = packs[lang].files.map(f => (packs[lang].dir || '') + f);
    const ran = [];
    const ctx = { self: {}, console, eval: code => ran.push(code) };
    vm.createContext(ctx);
    vm.runInContext(fs.readFileSync(path.join(site, 'bundles', lang + '.js'), 'utf8'), ctx);
    assert.equal(ran.length, files.length, lang + ': file count');
    files.forEach((f, i) => {
      assert.equal(ran[i], fs.readFileSync(path.join(root, f), 'utf8') + '\n//# sourceURL=' + f, lang + ': ' + f);
    });
  }
  console.log('PASS — bundles (' + Object.keys(packs).map(l => l + ' ' + packs[l].files.length + ' files').join(', ') + ')');
} finally {
  fs.rmSync(site, { recursive: true, force: true });
}
