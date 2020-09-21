importScripts('/mobile-mixer/game/_nuxt/workbox.4c4f5ca6.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/mobile-mixer/game/_nuxt/app.2063b30.js",
    "revision": "84c8aa9f459d8673e0314f47397bbb47"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/app.55b6ef3.css",
    "revision": "4db554c5215fb653bc5280c4514aee35"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/commons/app.244d59f.js",
    "revision": "461cde00d9abb1f9f6748f19ac8f34f3"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/index.2e15964.js",
    "revision": "75d55900588eaf41987f5ff8acd87967"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/index.97aa360.css",
    "revision": "a92288132f7c35982144c25b588ce2bf"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/runtime.db0fbb7.js",
    "revision": "da5c6179e9df2589e8d3a5b814b54112"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/vendors~app.90ca56a.js",
    "revision": "0381e05212d75f7aa3bf3fcd0bbf8ec1"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/vendors~app.c854c4e.css",
    "revision": "fab778e8e073446c09a55cd83c321167"
  }
], {
  "cacheId": "your-wireless",
  "directoryIndex": "/",
  "cleanUrls": false
})

workbox.clientsClaim()
workbox.skipWaiting()

workbox.routing.registerRoute(new RegExp('/mobile-mixer/game/_nuxt/.*'), workbox.strategies.cacheFirst({}), 'GET')

workbox.routing.registerRoute(new RegExp('/mobile-mixer/game/.*'), workbox.strategies.networkFirst({}), 'GET')
