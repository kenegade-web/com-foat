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
    "url": "/nascar-jumble/game/_nuxt/pages/index.3dff4b9.js",
    "revision": "71a09494c072702597d9e5f35226fe2a"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/index.a7cc22a.css",
    "revision": "daec7c63a6802a5ad4bf3629d0e05127"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/locked.d8123af.js",
    "revision": "ea542476382d0dab64f72cdf8b5701e6"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/runtime.ed03e41.js",
    "revision": "68738280a6420fca33306b4685aae18a"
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
