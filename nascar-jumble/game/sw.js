importScripts('/nascar-jumble/game/_nuxt/workbox.6041bd81.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/nascar-jumble/game/_nuxt/app.4608fe9.css",
    "revision": "157b1d8ed1baebf40cead253b1824bc1"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/app.965ef6f.js",
    "revision": "c628e9e78d2a1f3e5b40dc3e4913dc10"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/content/plugin.js.733947c.js",
    "revision": "8396d195b6824cbe9d8a4e384bc8f637"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/index.9a426bd.js",
    "revision": "05f765319534263dbdb27e6ee3fa261f"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/index.ad6beb1.css",
    "revision": "58b0db9b90cae93a3cef06ea4ff25777"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/locked.d8123af.js",
    "revision": "ea542476382d0dab64f72cdf8b5701e6"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/runtime.2b1c3f6.js",
    "revision": "96b97bdf7ff3ba3adc71718b2c7a1c9a"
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
