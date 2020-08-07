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
    "url": "/minions-jumble/game/_nuxt/index.29c5d97.js",
    "revision": "8600897530901580eec0b55f0fca354c"
  },
  {
    "url": "/minions-jumble/game/_nuxt/index.425542c.css",
    "revision": "d1c8db4d5e1e8e1877f54c9f5f4c279f"
  },
  {
    "url": "/minions-jumble/game/_nuxt/pages/locked.5697190.js",
    "revision": "306f3bf7ed2bd5c97d37099152543aa3"
  },
  {
    "url": "/minions-jumble/game/_nuxt/runtime.d108a06.js",
    "revision": "2ef7977b1a5e5de9492645011ab3abec"
  },
  {
    "url": "/minions-jumble/game/_nuxt/vendors~app.86ac4c0.js",
    "revision": "fc009547fcd06514fc57943d949d7da0"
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
