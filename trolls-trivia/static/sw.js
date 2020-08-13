importScripts('/trolls-trivia/game/_nuxt/workbox.4c4f5ca6.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/trolls-trivia/game/_nuxt/app.0ed5c5c.css",
    "revision": "04fceeec91ed150520ae82d54a40ad0e"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/app.c8dad2f.js",
    "revision": "78cc986df23e5ed7f090180c795a17e7"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/content/plugin.js.8757957.js",
    "revision": "f5e9521c30d3a26728540ea913f950ce"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/index.ae028e8.css",
    "revision": "c7a35d5388fc642c12679258b3d7b2b1"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/index.beecaa5.js",
    "revision": "01d5b68923cef2f1cc3abd9a3a6a8507"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/locked.bec6e7f.js",
    "revision": "9729b1abfa877c43ed6c8f2c6d0cf99f"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/runtime.6dcb5e1.js",
    "revision": "3828a647b5c9f0029fbed2128deabef6"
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
