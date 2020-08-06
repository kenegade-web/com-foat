importScripts('/trolls-trivia/game/_nuxt/workbox.4c4f5ca6.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/trolls-trivia/game/_nuxt/app.0c3e70a.css",
    "revision": "86736e3cf507bae51c58e30bdfcfa903"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/app.dbf3e9d.js",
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
    "url": "/trolls-trivia/game/_nuxt/pages/index.adb9389.js",
    "revision": "6d3af8e4432797c6d416684b1e3f7ffb"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/locked.e71c727.js",
    "revision": "4efacbe3e5e36b4514f80b82ca80ae3a"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/runtime.2fdb3ff.js",
    "revision": "0e1e383ef03bfcd56f561f43238897f3"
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
