// The old site installed a service worker that cached pages. This one replaces it,
// clears those caches and removes itself, so returning visitors get the live site.
self.addEventListener("install", () => self.skipWaiting())
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      await self.clients.claim()
      const keys = await caches.keys()
      await Promise.all(keys.map((k) => caches.delete(k)))
      await self.registration.unregister()
      const clients = await self.clients.matchAll({ type: "window" })
      clients.forEach((c) => c.navigate(c.url))
    })()
  )
})
