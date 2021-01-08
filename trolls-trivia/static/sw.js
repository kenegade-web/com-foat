importScripts('/trolls-trivia/game/_nuxt/workbox.4c4f5ca6.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/trolls-trivia/game/_nuxt/app.d17f514.js",
    "revision": "ee7018c51a78ca4d1ad684dd607d33ae"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/app.d22b512.css",
    "revision": "cd7cc82032f764b74d6d09b2eff21fdb"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/content/plugin.js.05a7f1e.js",
    "revision": "8135c2e57a47ae9a4f6fc615b2360289"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/index.3ea5e4d.css",
    "revision": "f93501f546b423133f8a4f75d8336d26"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/index.d9b61b3.js",
    "revision": "7f71d4eb29421382efc07c2d0e6c657f"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/locked.e2b5e37.js",
    "revision": "5979e076af24a78289e74b5976c1cc61"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/runtime.2f11b9e.js",
    "revision": "120d1deefa64993b8a8894346c9f20ab"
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
