importScripts('/trolls-trivia/game/_nuxt/workbox.4c4f5ca6.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/trolls-trivia/game/_nuxt/app.4f98a43.css",
    "revision": "1e714eb4c0686f357c6263c977279e96"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/app.b636bae.js",
    "revision": "f50e2faf3e06cecb3e6f6483c4b736e7"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/content/plugin.js.514d623.js",
    "revision": "857565ae1e4fccd0a02070d4d4648619"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/index.3ea5e4d.css",
    "revision": "f93501f546b423133f8a4f75d8336d26"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/index.e7b97d3.js",
    "revision": "e5f0cac726beb2ce53856b55aecca905"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/locked.e9c2ec0.js",
    "revision": "12cf1775620cc17a88512bdb383a1865"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/runtime.0eaf3b1.js",
    "revision": "e4624323bd5327a28ffc57136c7b9e72"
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
