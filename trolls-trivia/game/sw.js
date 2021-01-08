importScripts('/trolls-trivia/game/_nuxt/workbox.4c4f5ca6.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/trolls-trivia/game/_nuxt/app.4f98a43.css",
    "revision": "1e714eb4c0686f357c6263c977279e96"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/app.dd6d2d5.js",
    "revision": "1a62a9987be66d2df7a878b9dff692db"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/content/plugin.js.144333c.js",
    "revision": "cd7b7e05bfcacd30b1831c61847b1d48"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/index.3ea5e4d.css",
    "revision": "f93501f546b423133f8a4f75d8336d26"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/index.a3e90b4.js",
    "revision": "875af5aa539bf478059310cac4d75b8b"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/locked.65c6d83.js",
    "revision": "a5bc4600eecf2254ed8e9657eeb0dc48"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/runtime.b23396b.js",
    "revision": "170b275eb17534450c3ce9b8235caad5"
  }
], {
  "cacheId": "trolls-trivia",
  "directoryIndex": "/",
  "cleanUrls": false
})

workbox.clientsClaim()
workbox.skipWaiting()

workbox.routing.registerRoute(new RegExp('/trolls-trivia/game/_nuxt/.*'), workbox.strategies.cacheFirst({}), 'GET')

workbox.routing.registerRoute(new RegExp('/trolls-trivia/game/.*'), workbox.strategies.networkFirst({}), 'GET')
