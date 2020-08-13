importScripts('/trolls-trivia/game/_nuxt/workbox.4c4f5ca6.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/trolls-trivia/game/_nuxt/app.6f6841f.css",
    "revision": "eeec63ecad4a9fbcacfb26854df1c8ab"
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
    "url": "/trolls-trivia/game/_nuxt/pages/index.cbaafce.js",
    "revision": "05b781365f21f2e7e40509bb2d677094"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/locked.bec6e7f.js",
    "revision": "9729b1abfa877c43ed6c8f2c6d0cf99f"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/runtime.d36ec84.js",
    "revision": "d8ce0cbe58bce1b4f2e59ce46b80b316"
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
