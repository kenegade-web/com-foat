importScripts('/nascar-jumble/game/_nuxt/workbox.6041bd81.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/nascar-jumble/game/_nuxt/app.6bf6adc.css",
    "revision": "820c1f5b9a1bbb986da508144bf3320f"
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
    "url": "/nascar-jumble/game/_nuxt/pages/index.9b36d5e.js",
    "revision": "6c545ca480031c1e56bfdf852ac49462"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/index.9d7885d.css",
    "revision": "c3cb911776ab3160642aac4831a0b0a3"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/locked.d8123af.js",
    "revision": "ea542476382d0dab64f72cdf8b5701e6"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/runtime.518b832.js",
    "revision": "f2950216e0477358107973b8a49d473d"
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
