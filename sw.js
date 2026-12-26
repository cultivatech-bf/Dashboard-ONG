// Réseau d'abord : une nouvelle version publiée s'affiche dès l'ouverture suivante.
// La copie locale ne sert que sans connexion. Les données (Supabase) viennent d'un
// autre site et ne sont jamais gardées ici.
// Les trois tableaux de bord partagent la même adresse de base : chacun ne touche
// qu'à son propre cache.
var CACHE = 'cultivatech-ong-1'
var FICHIERS = ['./', 'cultivatech-app.js', 'manifest.webmanifest', 'icone-192.png']

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FICHIERS) }))
  self.skipWaiting()
})

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (noms) {
    return Promise.all(noms.filter(function (n) {
      return n.indexOf('cultivatech-ong-') === 0 && n !== CACHE
    }).map(function (n) { return caches.delete(n) }))
  }))
  self.clients.claim()
})

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) {
      var copie = r.clone()
      e.waitUntil(caches.open(CACHE).then(function (c) { return c.put(e.request, copie) }))
    }
    return r
  }).catch(function () {
    return caches.open(CACHE).then(function (c) {
      return c.match(e.request, { ignoreSearch: true })
    }).then(function (r) { return r || Response.error() })
  }))
})
