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
    "url": "/minions-jumble/game/_nuxt/index.602f81c.css",
    "revision": "298a1a2804cdfebbb6c8c7121a527d80"
  },
  {
    "url": "/minions-jumble/game/_nuxt/index.6677ea8.js",
    "revision": "bca5b149c2c4a2e6924297100b64e11d"
  },
  {
    "url": "/minions-jumble/game/_nuxt/pages/locked.5697190.js",
    "revision": "306f3bf7ed2bd5c97d37099152543aa3"
  },
  {
    "url": "/minions-jumble/game/_nuxt/runtime.94f5422.js",
    "revision": "f0ee4b86b0f792d90d5f86d7b2bfc5e3"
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
