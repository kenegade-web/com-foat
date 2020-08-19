importScripts('/trolls-trivia/game/_nuxt/workbox.4c4f5ca6.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/trolls-trivia/game/_nuxt/app.285d58e.css",
    "revision": "ec645e544c4a38ce99da1d5d81a43970"
  },
  {
    "url": "/trolls-trivia/game/_nuxt/app.b465a35.js",
    "revision": "2aa8967fd8ed6f90f1c41612748a9ddb"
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
