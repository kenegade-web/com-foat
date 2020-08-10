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
    "url": "/mobile-mixer/game/_nuxt/index.b31909d.css",
    "revision": "6a5af3bcfe1b5ad100948e931178645f"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/index.cf40ea8.js",
    "revision": "b36cde2d5ab25d58a7fda7851dd8d479"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/runtime.e609f95.js",
    "revision": "b5fe84c1ff3025088c607900c56d4f55"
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
