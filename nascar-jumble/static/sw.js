importScripts('/minions-jumble/game/_nuxt/workbox.6041bd81.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/minions-jumble/game/_nuxt/app.0ea4611.css",
    "revision": "7427e3acbbdb74d45e3d34bad0f11c47"
  },
  {
    "url": "/minions-jumble/game/_nuxt/app.1cd1684.js",
    "revision": "3596442aaaa92d2a6ed383523cb9e662"
  },
  {
    "url": "/minions-jumble/game/_nuxt/commons/app.a95e997.js",
    "revision": "313adf0d383205c4fcf322810be4a732"
  },
  {
    "url": "/minions-jumble/game/_nuxt/content.plugin.js.0d35d6a.js",
    "revision": "858efb04ddb60d2e112d81455cbb1028"
  },
  {
    "url": "/minions-jumble/game/_nuxt/index.57eeea6.js",
    "revision": "24e61324701ef4c190caf1ec25443b4d"
  },
  {
    "url": "/minions-jumble/game/_nuxt/index.7625515.css",
    "revision": "60d38387f982d89e86417ebf87c9e75a"
  },
  {
    "url": "/minions-jumble/game/_nuxt/pages/locked.c389b79.js",
    "revision": "ee7b85d8e458a15c4d2ebaa4f88d8024"
  },
  {
    "url": "/minions-jumble/game/_nuxt/runtime.741a1b6.js",
    "revision": "5d945a4808fca1e922fe3b7c6a8b5b1d"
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
