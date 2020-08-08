importScripts('/nascar-jumble/game/_nuxt/workbox.6041bd81.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/nascar-jumble/game/_nuxt/app.0ca87ce.css",
    "revision": "32b66f4a90cf03c0ba743d111451ad14"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/app.e0351d7.js",
    "revision": "707b6480f3c19216ef99b0032ef88e95"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/content/plugin.js.1c6a5aa.js",
    "revision": "610970072dc3ab58e278b82b0f48d3ce"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/index.88d96b2.js",
    "revision": "22f96238675e1ce463054882e735d296"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/index.ce9827e.css",
    "revision": "339a7723cbcf322c634cd6d67d6c49d2"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/locked.916cb2e.js",
    "revision": "03655fd7af854d913484b656ffa0e612"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/runtime.a36f2cd.js",
    "revision": "b77aa306efc267ff4bc1c250b7794efd"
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
