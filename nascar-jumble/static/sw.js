importScripts('/nascar-jumble/game/_nuxt/workbox.6041bd81.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/nascar-jumble/game/_nuxt/app.4d8b40b.js",
    "revision": "3acfe378bbc9ff6beb4bbf58ca23d897"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/app.8aaeb56.css",
    "revision": "20c1c91a0fa95fa8867e27967b1c1fd5"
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
    "url": "/nascar-jumble/game/_nuxt/index.49b4914.js",
    "revision": "20063192a1a493eeccbbf3df5ca9e9d3"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/index.63342b8.css",
    "revision": "ceb57c45c196a7f54b8729b524e265e9"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/locked.126c705.js",
    "revision": "bcbffcdc86f9adcbc655609d1148f4c5"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/runtime.4611ff0.js",
    "revision": "13123d4cff1cf5cd738d8f1cdf70c966"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/vendors~app.9625a53.js",
    "revision": "3681e713f754937bb80e5169b9246bd1"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/vendors~app.ecda770.css",
    "revision": "0dc6f55b958bfa836fd88d283cb53bc5"
  }
], {
  "cacheId": "foat-nascar-jumble",
  "directoryIndex": "/",
  "cleanUrls": false
})

workbox.clientsClaim()
workbox.skipWaiting()

workbox.routing.registerRoute(new RegExp('/nascar-jumble/game/_nuxt/.*'), workbox.strategies.cacheFirst({}), 'GET')

workbox.routing.registerRoute(new RegExp('/nascar-jumble/game/.*'), workbox.strategies.networkFirst({}), 'GET')
