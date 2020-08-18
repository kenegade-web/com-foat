importScripts('/nascar-jumble/game/_nuxt/workbox.6041bd81.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/nascar-jumble/game/_nuxt/app.ec408bc.js",
    "revision": "c04b797baf305a042963bb0765a1e778"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/app.f11593d.css",
    "revision": "aa6b53ac0a3222282efbece50ed4aefd"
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
    "url": "/nascar-jumble/game/_nuxt/index.38d9be3.js",
    "revision": "35fd0eca1e2d610e174922ad708801a7"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/index.63342b8.css",
    "revision": "ceb57c45c196a7f54b8729b524e265e9"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/locked.c389b79.js",
    "revision": "ee7b85d8e458a15c4d2ebaa4f88d8024"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/runtime.9d5acda.js",
    "revision": "b0e38758bd5740a94db8e025721424af"
  }
], {
  "cacheId": "foat-nascar-jumble",
  "directoryIndex": "/",
  "cleanUrls": false
})

workbox.clientsClaim()
workbox.skipWaiting()

workbox.routing.registerRoute(new RegExp('/nascar-jumble/game/_nuxt/.*'), workbox.strategies.cacheFirst({}), 'GET')

workbox.routing.registerRoute(new RegExp('/nascar-jumble/game/.*'), workbox.strategies.networkFirst({}), 'GET')
