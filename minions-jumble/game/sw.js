importScripts('/minions-jumble/game/_nuxt/workbox.6041bd81.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/minions-jumble/game/_nuxt/app.2198fe0.js",
    "revision": "da336a65e26bda52487b48835af1c53b"
  },
  {
    "url": "/minions-jumble/game/_nuxt/app.a0435c6.css",
    "revision": "c3b1bc28e98e7341c797eff26e44c38c"
  },
  {
    "url": "/minions-jumble/game/_nuxt/commons/app.880cfe7.js",
    "revision": "04bdec423cba62d71fbf751e00cd7194"
  },
  {
    "url": "/minions-jumble/game/_nuxt/content.plugin.js.fa78627.js",
    "revision": "e5a3f01069af2533060012b376cdd0db"
  },
  {
    "url": "/minions-jumble/game/_nuxt/index.e30f5f8.js",
    "revision": "2b7e8f7e0e9c19a1f1e2a5f476f45f98"
  },
  {
    "url": "/minions-jumble/game/_nuxt/index.ed2f3e9.css",
    "revision": "3d11acab3eb11cc68602302b8272e596"
  },
  {
    "url": "/minions-jumble/game/_nuxt/pages/locked.5697190.js",
    "revision": "306f3bf7ed2bd5c97d37099152543aa3"
  },
  {
    "url": "/minions-jumble/game/_nuxt/runtime.685b885.js",
    "revision": "f31e9a5ef043236f9ddda0b26a36aa14"
  },
  {
    "url": "/minions-jumble/game/_nuxt/vendors~app.15e346e.js",
    "revision": "5c28d0e80a0f8ab99e93f9f67c4499cd"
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
