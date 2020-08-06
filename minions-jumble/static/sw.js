importScripts('/minions-jumble/game/_nuxt/workbox.6041bd81.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/minions-jumble/game/_nuxt/app.b5fb65b.js",
    "revision": "7cbccfb345a550b5220d8bd10c8c55af"
  },
  {
    "url": "/minions-jumble/game/_nuxt/app.e6b8a8f.css",
    "revision": "84698bf47d1b0cc7552709f69ff5271c"
  },
  {
    "url": "/minions-jumble/game/_nuxt/commons/app.306bd54.js",
    "revision": "5b5659acb95c01ffb42605f66aed41fe"
  },
  {
    "url": "/minions-jumble/game/_nuxt/content.plugin.js.87e6304.js",
    "revision": "9671a85ad496c70f5bc2ca6256971012"
  },
  {
    "url": "/minions-jumble/game/_nuxt/index.1adef3c.js",
    "revision": "27bf45f5d4ee26d8d59843c6a83e83e1"
  },
  {
    "url": "/minions-jumble/game/_nuxt/index.602f81c.css",
    "revision": "298a1a2804cdfebbb6c8c7121a527d80"
  },
  {
    "url": "/minions-jumble/game/_nuxt/pages/locked.0deebaf.js",
    "revision": "6dc664a6118846e0b514fea959e5f4bd"
  },
  {
    "url": "/minions-jumble/game/_nuxt/runtime.1e68f30.js",
    "revision": "b9dc58144029a46a1878bf343dc7a00b"
  },
  {
    "url": "/minions-jumble/game/_nuxt/vendors~app.8dca447.js",
    "revision": "3f32f1255badd5eeabbca31b2ccd2d5b"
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
