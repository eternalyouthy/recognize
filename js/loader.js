/* Language-pack loader. Packs are plain <script> files (no fetch), so this works from file:// and static hosting.
 * GT.loadPack(lang) loads the files listed in data/manifest.js (GT_PACKS[lang]) in order, with the pack set as
 * the registration target, and resolves when all have executed. Packs load one at a time; a missing file is
 * recorded in pack.loadErrors (and GT.loadErrors) but never stops the app.
 * Translations into further known languages (GT_KNOW_FILES) come after the pack, and only for the language in GT.know. */
(function () {
  'use strict';
  var chain = Promise.resolve();
  GT.packFiles = function (lang) {
    var p = (self.GT_PACKS || {})[lang];
    return p ? p.files.map(function (f) { return (p.dir || '') + f; }) : [];
  };
  function knowFiles(learn, know) { return ((self.GT_KNOW_FILES || {})[learn] || {})[know] || []; }

  /** Runs the files of a pack (key 'de') or of its translations (key 'de.tr') for `pack`, then done(everything loaded?). */
  function run(key, files, pack, done) {
    var left = files.length, ok = true;
    GT._target = pack;
    function finish() { GT._target = null; done(ok); }
    if (!left) { finish(); return; }
    /* Deployed site: one bundle per key (tools/build-bundles.cjs adds GT_BUNDLES to the deployed manifest).
     * The source folder has no bundles, so it always loads the individual files below. A bundle that fails
     * to load (offline, missing) executes nothing, so the individual files are a safe fallback. */
    var hash = (self.GT_BUNDLES || {})[key];
    if (hash) {
      var b = document.createElement('script');
      b.src = 'bundles/' + key + '.js?v=' + hash;
      b.onload = finish;
      b.onerror = function () { b.remove(); loadFiles(); };
      document.body.appendChild(b);
      return;
    }
    loadFiles();
    function loadFiles() {
      files.forEach(function (src) {
        var s = document.createElement('script');
        function end() { if (--left === 0) finish(); }
        s.src = src;
        s.async = false;   // keep execution order
        s.onload = end;
        s.onerror = function () { ok = false; pack.loadErrors.push(src); GT.loadErrors.push(src); end(); };
        document.body.appendChild(s);
      });
    }
  }

  /** Are there translations for this pair that have not been loaded yet? */
  GT.knowPending = function (learn, know) {
    var pack = GT.packs[learn];
    return !!knowFiles(learn, know).length && !(pack && pack.knowLoaded && pack.knowLoaded[know] === true);
  };
  /** Translations of pack `learn` into `know`. What could not be loaded (offline) is tried again next time; until then the fallback language shows. */
  function loadKnow(learn, know) {
    var pack = GT.packs[learn], state = pack.knowLoaded || (pack.knowLoaded = {});
    if (!GT.knowPending(learn, know)) return Promise.resolve(pack);
    if (state[know]) return state[know];
    return (state[know] = chain = chain.then(function () {
      return new Promise(function (resolve) {
        run(learn + '.' + know, knowFiles(learn, know), pack, function (ok) {
          if (ok) state[know] = true; else delete state[know];
          if (GT.inheritTopicTexts) GT.inheritTopicTexts(pack, know);
          resolve(pack);
        });
      });
    }));
  }

  /** Resolves when the pack is there and, with it, its translations into the language the reader knows now. */
  GT.loadPack = function (lang) {
    var base = loadBase(lang), know = GT.know;
    return GT.knowPending(lang, know) ? base.then(function () { return loadKnow(lang, know); }) : base;
  };
  function loadBase(lang) {
    var pack = GT.packs[lang] || GT.definePack(lang, {});
    if (pack.loaded) return Promise.resolve(pack);
    if (pack.loading) return pack.loading;
    pack.loading = chain = chain.then(function () {
      return new Promise(function (resolve) {
        run(lang, GT.packFiles(lang), pack, function () {
          pack.loaded = true;
          if (GT.setupExpressions) { try { GT.setupExpressions(pack); } catch (e) { pack.loadErrors.push('expressions: ' + e.message); } }
          if (GT.setupGrammarLevels) { try { GT.setupGrammarLevels(pack); } catch (e) { pack.loadErrors.push('grammar levels: ' + e.message); } }
          if (GT.setupRootsExclusivity) { try { GT.setupRootsExclusivity(pack); } catch (e) { pack.loadErrors.push('roots exclusivity: ' + e.message); } }
          if (GT.validatePack) { try { GT.validatePack(pack); } catch (e) { pack.loadErrors.push('validate: ' + e.message); } }
          (pack.config.afterLoad || []).forEach(function (fn) {
            try { fn(pack); } catch (e) { pack.loadErrors.push('afterLoad: ' + e.message); }
          });
          resolve(pack);
        });
      });
    });
    return pack.loading;
  }
})();
