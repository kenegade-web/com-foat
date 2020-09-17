importScripts('/mobile-mixer/game/_nuxt/workbox.4c4f5ca6.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/mobile-mixer/game/_nuxt/app.4a52d5a.js",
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
    "url": "/mobile-mixer/game/_nuxt/index.4de34c0.css",
    "revision": "60e943421f5611fb478b900b059d7dcb"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/index.7f1aba1.js",
    "revision": "56ee7fbad7a54db9187d5a16fc1d7aa7"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/runtime.18f57a8.js",
    "revision": "542cdc72d3a4b2bd9675ee99a74e0525"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/vendors~app.c854c4e.css",
    "revision": "fab778e8e073446c09a55cd83c321167"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/vendors~app.cfcc805.js",
    "revision": "20cd76b6456b11b1851c4892b6e41adb"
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
