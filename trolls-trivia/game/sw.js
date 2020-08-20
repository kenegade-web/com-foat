importScripts('/trolls-trivia/game/_nuxt/workbox.4c4f5ca6.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/trolls-trivia/game/_nuxt/app.38f9aa8.css",
    "revision": "d57186220b56cfc8bf7c52948097815c"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/app.d6fc912.js",
    "revision": "dbaa3d9eff1a0ef33a4d7fc688bad9bf"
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
    "url": "/trolls-trivia/game/_nuxt/pages/index.c70b5e7.js",
    "revision": "9c665277c82224e2ef6cae41cdac6939"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/pages/locked.e71c727.js",
    "revision": "4efacbe3e5e36b4514f80b82ca80ae3a"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/runtime.2681155.js",
    "revision": "92476a85a145eb0289546aad1fae021b"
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
