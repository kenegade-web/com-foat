importScripts('/your-wireless/game/_nuxt/workbox.4c4f5ca6.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/your-wireless/game/_nuxt/app.2063b30.js",
    "revision": "84c8aa9f459d8673e0314f47397bbb47"
  },
  {
    "url": "/your-wireless/game/_nuxt/app.ef722cb.css",
    "revision": "3d75e9fa0c63ac279f079c97353cf9a4"
  },
  {
    "url": "/your-wireless/game/_nuxt/commons/app.244d59f.js",
    "revision": "461cde00d9abb1f9f6748f19ac8f34f3"
  },
  {
    "url": "/your-wireless/game/_nuxt/index.97aa360.css",
    "revision": "a92288132f7c35982144c25b588ce2bf"
  },
  {
    "url": "/your-wireless/game/_nuxt/index.dabd3f3.js",
    "revision": "c086c9bb56b83c6465eac2b10ab8557b"
  },
  {
    "url": "/your-wireless/game/_nuxt/runtime.1f56a3b.js",
    "revision": "01394c2add4198007d6e7dce2854f0c4"
  },
  {
    "url": "/your-wireless/game/_nuxt/vendors~app.9ec1405.js",
    "revision": "39645c8c2efd4b5ce6f1afcd4d939179"
  },
  {
    "url": "/your-wireless/game/_nuxt/vendors~app.c854c4e.css",
    "revision": "fab778e8e073446c09a55cd83c321167"
  }
], {
  "cacheId": "your-wireless",
  "directoryIndex": "/",
  "cleanUrls": false
})

workbox.clientsClaim()
workbox.skipWaiting()

workbox.routing.registerRoute(new RegExp('/your-wireless/game/_nuxt/.*'), workbox.strategies.cacheFirst({}), 'GET')

workbox.routing.registerRoute(new RegExp('/your-wireless/game/.*'), workbox.strategies.networkFirst({}), 'GET')
