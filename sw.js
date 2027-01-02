/* Service worker: offline support for the language trainer.
 * Strategy: precache the app shell + data files; network-first for app files
 * (fresh when online, cached copy when offline); cache-first for the self-hosted fonts.
 * Bump VERSION when you want to force a clean cache. */
var CACHE_PREFIX = 'etrnl-recognize-';
var VERSION = CACHE_PREFIX + '304';
var FONT_CACHE = CACHE_PREFIX + 'fonts';
var BOOK_CACHE = CACHE_PREFIX + 'books';   // chapters the reader has opened; kept when the app updates
importScripts('data/manifest.js');

var SHELL = [
  './', 'css/fonts.css', 'css/app.css',
  'js/core.js', 'js/i18n.js', 'js/topics.js', 'js/loader.js', 'js/validate.js', 'js/fsrs.js', 'js/store.js', 'js/whichform.js', 'js/roulette.js', 'js/search.js', 'js/reading.js', 'js/record.js', 'js/books.js', 'js/film.js', 'js/dictation.js', 'js/compare.js', 'js/similar.js', 'js/forms/de.js', 'js/forms/en.js', 'js/forms/ru.js', 'js/app.js',
  'js/progress-key.js', 'data/about.js', 'data/manifest.js', 'manifest.webmanifest',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'
];
// Every language pack (German, English, Russian …) and cross-language link files are precached for offline use.
(self.GT_LINK_FILES || []).forEach(function (f) { SHELL.push(f); });
Object.keys(self.GT_PACKS || {}).forEach(function (lang) {
  // Deployed site: one content-hashed bundle per pack (js/loader.js loads the same URL).
  var hash = (self.GT_BUNDLES || {})[lang];
  if (hash) { SHELL.push('bundles/' + lang + '.js?v=' + hash); return; }
  var p = self.GT_PACKS[lang];
  (p.files || []).forEach(function (f) { SHELL.push((p.dir || '') + f); });
});

/* Translations into further known languages are not precached: most readers need none of them. The ones a reader has used
 * are in the cache of the previous version (the fetch handler puts them there), and the update takes them along. */
var KNOW = [];
Object.keys(self.GT_KNOW_FILES || {}).forEach(function (learn) {
  Object.keys(self.GT_KNOW_FILES[learn]).forEach(function (know) {
    var hash = (self.GT_BUNDLES || {})[learn + '.' + know];
    if (hash) KNOW.push('bundles/' + learn + '.' + know + '.js?v=' + hash);
    else self.GT_KNOW_FILES[learn][know].forEach(function (f) { KNOW.push(f); });
  });
});

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    // Add individually so one missing file doesn't break the install. A file that fails to download is taken from the
    // previous version's cache (activate deletes that one), and an unchanged bundle is copied instead of downloaded again.
    function fromOld(u) {
      return caches.match(u).then(function (hit) { return hit ? c.put(u, hit).then(function () { return true; }) : false; }).catch(function () { return false; });
    }
    function keep(u) {
      return caches.match(u, { ignoreSearch: true }).then(function (old) {
        if (!old) return;   // never used here
        return c.add(u).catch(function () { return c.put(u, old); });
      }).catch(function () {});
    }
    return Promise.all(KNOW.map(keep).concat(SHELL.map(function (u) {
      var add = function () { return c.add(u).then(function () { return true; }); };
      return u.indexOf('?v=') > 0 ? fromOld(u).then(function (ok) { return ok || add().catch(function () {}); }) : add().catch(function () { return fromOld(u); });
    })));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) {
      return k.startsWith(CACHE_PREFIX) && k !== VERSION && k !== FONT_CACHE && k !== BOOK_CACHE;
    }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (!url.href.startsWith(self.registration.scope)) return;
  // Own fonts: cache-first. File names carry the font version, so this cache outlives app updates.
  if (url.href.indexOf(self.registration.scope + 'fonts/') === 0) {
    e.respondWith(caches.open(FONT_CACHE).then(function (cache) {
      return cache.match(req).then(function (hit) {
        return hit || fetch(req).then(function (res) { if (res && res.status === 200) cache.put(req, res.clone()); return res; });
      });
    }));
    return;
  }
  // Book chapters are not precached: network first, and every opened chapter stays available offline.
  if (url.href.indexOf(self.registration.scope + 'data/books/') === 0) {
    e.respondWith(caches.open(BOOK_CACHE).then(function (cache) {
      return fetch(req, { cache: 'no-cache' }).then(function (res) { if (res && res.status === 200) cache.put(req, res.clone()); return res; })
        .catch(function () { return cache.match(req).then(function (hit) { return hit || Response.error(); }); });
    }));
    return;
  }
  // App files: network first (so updates show up immediately), cache as offline fallback.
  // cache: 'no-cache' revalidates with the server, so a new deploy is never hidden by the HTTP cache.
  e.respondWith(fetch(req, { cache: 'no-cache' }).then(function (res) {
    if (res && res.status === 200) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }).catch(function () {}); }
    return res;
  }).catch(function () {
    return caches.open(VERSION).then(function (cache) {
      return cache.match(req, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        // cache.match() is a promise (always truthy): resolve it before falling back to a network error.
        return (req.mode === 'navigate' ? cache.match('./') : Promise.resolve(null)).then(function (r) { return r || Response.error(); });
      });
    });
  }));
});
