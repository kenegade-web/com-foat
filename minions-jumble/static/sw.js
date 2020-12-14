importScripts('/minions-jumble/game/_nuxt/workbox.6041bd81.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/minions-jumble/game/_nuxt/app.365fb5a.js",
    "revision": "114d6efab74010f50ff05e46fbfee377"
  },
  {
    "url": "/minions-jumble/game/_nuxt/app.7d8dec2.css",
    "revision": "b7768f74eb9bd7be8d0c380437afe5a4"
  },
  {
    "url": "/minions-jumble/game/_nuxt/commons/app.26942e9.js",
    "revision": "2021b8c43bb3af95eb334beebddb75f1"
  },
  {
    "url": "/minions-jumble/game/_nuxt/content.plugin.js.60f0204.js",
    "revision": "33d0d1bdab65d4d61cbc51ae97612435"
  },
  {
    "url": "/minions-jumble/game/_nuxt/index.894cacf.css",
    "revision": "ac8f9c5f017627b94b160d8c6bdaf8c0"
  },
  {
    "url": "/minions-jumble/game/_nuxt/index.affd2de.js",
    "revision": "688e76aec6ebfffe4419c399d1361d45"
  },
  {
    "url": "/minions-jumble/game/_nuxt/pages/locked.68b8efe.js",
    "revision": "479a219cffeb542db6fe8cfec0c62623"
  },
  {
    "url": "/minions-jumble/game/_nuxt/runtime.3b2cfbe.js",
    "revision": "f8acb81275f604ae63ffb09f9932ff72"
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
