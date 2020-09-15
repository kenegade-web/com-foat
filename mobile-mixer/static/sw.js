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
    "url": "/mobile-mixer/game/_nuxt/index.59a26dc.js",
    "revision": "e57b4ee4a7905bcfb2ff7fbf1d03670e"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/runtime.ffe6b4c.js",
    "revision": "a7ca861f1ccad57d96a3c7ca0cbf51ce"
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
