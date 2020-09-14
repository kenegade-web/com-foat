importScripts('/mobile-mixer/game/_nuxt/workbox.4c4f5ca6.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/mobile-mixer/game/_nuxt/app.4a52d5a.js",
    "revision": "84c8aa9f459d8673e0314f47397bbb47"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/app.d1bb514.css",
    "revision": "6551eb911424da7fa89726c3870aa728"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/commons/app.244d59f.js",
    "revision": "461cde00d9abb1f9f6748f19ac8f34f3"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/index.267e917.js",
    "revision": "1c30f0cae44b6333174c8c07b0597f6f"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/index.4de34c0.css",
    "revision": "60e943421f5611fb478b900b059d7dcb"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/runtime.9e611cc.js",
    "revision": "c94bd99afc160f8adcc0227b8fc9d829"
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
