importScripts('/mobile-mixer/game/_nuxt/workbox.4c4f5ca6.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/mobile-mixer/game/_nuxt/app.4d641b6.css",
    "revision": "ab5dc70637de6e53ab6445032261672b"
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
    "url": "/mobile-mixer/game/_nuxt/index.39e848e.js",
    "revision": "3a5272b3cfff24a61322bbb970f76b66"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/index.a90404d.css",
    "revision": "8b503ad64821dd6ad01ffd08220ec8a8"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/runtime.fd304b4.js",
    "revision": "f4f62e38181a3952599e39589d835384"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/vendors~app.a1094b8.js",
    "revision": "efc6308b48facb1ff93f2bb31dd5cf52"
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
