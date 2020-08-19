importScripts('/nascar-jumble/game/_nuxt/workbox.6041bd81.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/nascar-jumble/game/_nuxt/app.7e42802.js",
    "revision": "2cbc8aaa0f233acb574123b83e8672e3"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/app.a750cc9.css",
    "revision": "35a3a5aab328a1ebcfb26deac7d6b089"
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
    "url": "/nascar-jumble/game/_nuxt/pages/index.fe4264e.js",
    "revision": "3de9c2ecef07df208d8f7d9f1e83790d"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/locked.916cb2e.js",
    "revision": "03655fd7af854d913484b656ffa0e612"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/runtime.fb21425.js",
    "revision": "12974539549a59b20575307543dca7a0"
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
