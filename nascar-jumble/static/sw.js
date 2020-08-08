importScripts('/nascar-jumble/game/_nuxt/workbox.6041bd81.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/nascar-jumble/game/_nuxt/app.08bced4.css",
    "revision": "d1c73c4dfc8cdabca8823c8869911f1a"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/app.4d8b40b.js",
    "revision": "3acfe378bbc9ff6beb4bbf58ca23d897"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/commons/app.f2c36b8.js",
    "revision": "113ef0ac82a63d82f2fc63244b30fad7"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/content.plugin.js.8ff583a.js",
    "revision": "d9bb80e4059173be6c535dd66cf5c358"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/index.7625515.css",
    "revision": "60d38387f982d89e86417ebf87c9e75a"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/index.f1f1653.js",
    "revision": "3bcf4774e7b73800b10f066132daf86f"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/locked.126c705.js",
    "revision": "bcbffcdc86f9adcbc655609d1148f4c5"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/runtime.bded770.js",
    "revision": "d4405a38381bd476ab5421b05b519158"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/vendors~app.d734d8d.js",
    "revision": "e82df7b8e98d2325e459666f79ff3b73"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/vendors~app.ecda770.css",
    "revision": "0dc6f55b958bfa836fd88d283cb53bc5"
  }
], {
  "cacheId": "foat-minions-jumble",
  "directoryIndex": "/",
  "cleanUrls": false
})

workbox.clientsClaim()
workbox.skipWaiting()

workbox.routing.registerRoute(new RegExp('/nascar-jumble/game/_nuxt/.*'), workbox.strategies.cacheFirst({}), 'GET')

workbox.routing.registerRoute(new RegExp('/nascar-jumble/game/.*'), workbox.strategies.networkFirst({}), 'GET')
