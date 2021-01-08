importScripts('/trolls-trivia/game/_nuxt/workbox.4c4f5ca6.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/trolls-trivia/game/_nuxt/app.01dc615.js",
    "revision": "7817670a8c2edc75939879f5e1259d78"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/app.4f98a43.css",
    "revision": "1e714eb4c0686f357c6263c977279e96"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/content/plugin.js.be2e65e.js",
    "revision": "e2cd691541d767ff59ca0c2bf52ef45a"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/index.3ea5e4d.css",
    "revision": "f93501f546b423133f8a4f75d8336d26"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/index.dd77e95.js",
    "revision": "b1a0df42343cc18dfa8c4465fc130bd8"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/locked.a053eab.js",
    "revision": "da5e6d070617aff631d822c86b06af8b"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/runtime.027fbc4.js",
    "revision": "cbc882df2501bb1c5e64ea35c188470f"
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
