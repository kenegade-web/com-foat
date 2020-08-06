importScripts('/trolls-trivia/game/_nuxt/workbox.4c4f5ca6.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/trolls-trivia/game/_nuxt/app.0c3e70a.css",
    "revision": "86736e3cf507bae51c58e30bdfcfa903"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/app.7d8c349.js",
    "revision": "c199877618dedba5dbc7847a3c35c0d4"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/content/plugin.js.5bb1943.js",
    "revision": "c20bafdd75dc7101960d0d961ee70aef"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/index.3ea5e4d.css",
    "revision": "f93501f546b423133f8a4f75d8336d26"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/index.b23742b.js",
    "revision": "1a445017b8271dfaae7259f8035885e8"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/locked.e71c727.js",
    "revision": "4efacbe3e5e36b4514f80b82ca80ae3a"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/runtime.79a8fdf.js",
    "revision": "4c5836dc035b555fb164eae4b8d9acdd"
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
