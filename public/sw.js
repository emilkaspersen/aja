const CACHE = 'traker-v1'
const SHELL = ['/', '/history', '/program']

self.addEventListener('install', e => {
  self.skipWaiting()
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)))
})

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', e => {
  const { request } = e
  if (request.method !== 'GET') return

  // Navigation: network first, cache fallback
  if (request.mode === 'navigate') {
    e.respondWith(
      fetch(request)
        .then(r => {
          const clone = r.clone()
          caches.open(CACHE).then(c => c.put(request, clone))
          return r
        })
        .catch(() => caches.match(request).then(r => r ?? caches.match('/')))
    )
    return
  }

  // Static assets: cache first, network fallback + update cache
  e.respondWith(
    caches.match(request).then(cached => {
      const fromNetwork = fetch(request).then(r => {
        if (r.ok) {
          const clone = r.clone()
          caches.open(CACHE).then(c => c.put(request, clone))
        }
        return r
      })
      return cached ?? fromNetwork
    })
  )
})
