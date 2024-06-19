importScripts('/nascar-jumble/game/_nuxt/workbox.6041bd81.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/nascar-jumble/game/_nuxt/app.4608fe9.css",
    "revision": "157b1d8ed1baebf40cead253b1824bc1"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/app.967521e.js",
    "revision": "850de7282f3a2895588dd192c6e777d7"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/content/plugin.js.733947c.js",
    "revision": "8396d195b6824cbe9d8a4e384bc8f637"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/index.a9ee992.js",
    "revision": "c608cc01ac1d8c22c50ebc0fd57be933"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/index.c8363b0.css",
    "revision": "a889245788bd48fe90be69b1aee002e3"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/locked.d8123af.js",
    "revision": "ea542476382d0dab64f72cdf8b5701e6"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/runtime.d9a17e9.js",
    "revision": "351d3ba011b6b69c3a29e05b5a7be67c"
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
