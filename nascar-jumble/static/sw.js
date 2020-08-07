importScripts('/nascar-jumble/game/_nuxt/workbox.6041bd81.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/nascar-jumble/game/_nuxt/app.544995f.css",
    "revision": "fd3ceaa089a8cba3920b4044beaec404"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/app.92477b8.js",
    "revision": "5a55f4ede05861aabfd3d7244100ab99"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/commons/app.a95e997.js",
    "revision": "313adf0d383205c4fcf322810be4a732"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/content.plugin.js.0d35d6a.js",
    "revision": "858efb04ddb60d2e112d81455cbb1028"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/index.57eeea6.js",
    "revision": "24e61324701ef4c190caf1ec25443b4d"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/index.7625515.css",
    "revision": "60d38387f982d89e86417ebf87c9e75a"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/locked.c389b79.js",
    "revision": "ee7b85d8e458a15c4d2ebaa4f88d8024"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/runtime.55facf0.js",
    "revision": "896cd58e2330d498ca05019a6537452a"
  }
], {
  "cacheId": "foat-minions-jumble",
  "directoryIndex": "/",
  "cleanUrls": false
})

workbox.clientsClaim()
workbox.skipWaiting()

workbox.routing.registerRoute(new RegExp('/nascar-jumble/game/_nuxt/.*'), workbox.strategies.cacheFirst({}), 'GET')

workbox.routing.registerRoute(new RegExp('/nascar-jumble/game/.*'), workbox.strategies.networkFirst({}), 'GET')
