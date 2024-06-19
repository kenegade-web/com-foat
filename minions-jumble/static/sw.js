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
    "url": "/minions-jumble/game/_nuxt/index.6d89c2a.css",
    "revision": "8de431f1ae42ebbec9ab67a6210f3478"
  },
  {
    "url": "/minions-jumble/game/_nuxt/index.8d217eb.js",
    "revision": "fd8a47dafcd6135d04c41c309238e1d9"
  },
  {
    "url": "/minions-jumble/game/_nuxt/pages/locked.4fa5c91.js",
    "revision": "8a18830fe14f3bb1ffa0e62af5076b27"
  },
  {
    "url": "/minions-jumble/game/_nuxt/runtime.21777c5.js",
    "revision": "c2fe2e7583993f158159474af8f623fa"
  },
  {
    "url": "/minions-jumble/game/_nuxt/vendors~app.96e8647.js",
    "revision": "f22c5d09d1a2eff0c48e462c1af118b1"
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
