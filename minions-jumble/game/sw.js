importScripts('/minions-jumble/game/_nuxt/workbox.6041bd81.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/minions-jumble/game/_nuxt/app.2c0a92e.js",
    "revision": "95586b4100f8d2f0a8a1c81b4a8ab155"
  },
  {
    "url": "/minions-jumble/game/_nuxt/app.3a43b64.css",
    "revision": "10a4abe056b46d4228656117ced61479"
  },
  {
    "url": "/minions-jumble/game/_nuxt/commons/app.880cfe7.js",
    "revision": "04bdec423cba62d71fbf751e00cd7194"
  },
  {
    "url": "/minions-jumble/game/_nuxt/content.plugin.js.68c0965.js",
    "revision": "6a42712e9752213f0a48eb58b1e9467e"
  },
  {
    "url": "/minions-jumble/game/_nuxt/index.95f1218.css",
    "revision": "d10ae8e2580d4b31f700d8612d6690c5"
  },
  {
    "url": "/minions-jumble/game/_nuxt/index.d3a44f7.js",
    "revision": "a273898bb007e602a703a5049b0e4810"
  },
  {
    "url": "/minions-jumble/game/_nuxt/pages/locked.4fa5c91.js",
    "revision": "8a18830fe14f3bb1ffa0e62af5076b27"
  },
  {
    "url": "/minions-jumble/game/_nuxt/runtime.41f8988.js",
    "revision": "7143d83e4e09077732a7390a67fee49a"
  },
  {
    "url": "/minions-jumble/game/_nuxt/vendors~app.aab2ad8.js",
    "revision": "6a4c33c1b119ad9f2f51f99919784b2a"
  },
  {
    "url": "/minions-jumble/game/_nuxt/vendors~app.ecda770.css",
    "revision": "0dc6f55b958bfa836fd88d283cb53bc5"
  }
], {
  "cacheId": "foat-minions-jumble",
  "directoryIndex": "/",
  "cleanUrls": false
})

workbox.clientsClaim()
workbox.skipWaiting()

workbox.routing.registerRoute(new RegExp('/minions-jumble/game/_nuxt/.*'), workbox.strategies.cacheFirst({}), 'GET')

workbox.routing.registerRoute(new RegExp('/minions-jumble/game/.*'), workbox.strategies.networkFirst({}), 'GET')
