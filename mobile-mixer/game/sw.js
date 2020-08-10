importScripts('/mobile-mixer/game/_nuxt/workbox.4c4f5ca6.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/mobile-mixer/game/_nuxt/app.364a2f2.css",
    "revision": "671d071b73453c20ee274bb2bdb6b8c0"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/app.8f988bd.js",
    "revision": "65bbb72004be7a8db21b5f542d17c180"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/commons/app.244d59f.js",
    "revision": "461cde00d9abb1f9f6748f19ac8f34f3"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/index.9f60990.js",
    "revision": "258e7c95f67fc3a8f620b53b30789bf5"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/index.b31909d.css",
    "revision": "6a5af3bcfe1b5ad100948e931178645f"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/runtime.72b6db1.js",
    "revision": "d53c6721a86a6c2cd5b21636d72dc36b"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/vendors~app.61764a8.js",
    "revision": "2125d35a20ce5cdd63ddd84c34308dc9"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/vendors~app.c854c4e.css",
    "revision": "fab778e8e073446c09a55cd83c321167"
  }
], {
  "cacheId": "mobile-mixer",
  "directoryIndex": "/",
  "cleanUrls": false
})

workbox.clientsClaim()
workbox.skipWaiting()

workbox.routing.registerRoute(new RegExp('/mobile-mixer/game/_nuxt/.*'), workbox.strategies.cacheFirst({}), 'GET')

workbox.routing.registerRoute(new RegExp('/mobile-mixer/game/.*'), workbox.strategies.networkFirst({}), 'GET')
