importScripts('/nascar-jumble/game/_nuxt/workbox.6041bd81.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/nascar-jumble/game/_nuxt/app.a750cc9.css",
    "revision": "35a3a5aab328a1ebcfb26deac7d6b089"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/app.ce5b7c3.js",
    "revision": "707b6480f3c19216ef99b0032ef88e95"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/content/plugin.js.1c6a5aa.js",
    "revision": "610970072dc3ab58e278b82b0f48d3ce"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/index.4a7c4e7.css",
    "revision": "f3a3cd630306a52211e645a246f5ede7"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/index.b58b1a3.js",
    "revision": "1095cd2f3ddf40e416d09c9fb9edc224"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/locked.916cb2e.js",
    "revision": "03655fd7af854d913484b656ffa0e612"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/runtime.cab1ede.js",
    "revision": "d4884d11496ac415c2537f40cba90782"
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
