importScripts('/nascar-jumble/game/_nuxt/workbox.6041bd81.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/nascar-jumble/game/_nuxt/app.3c0fee8.css",
    "revision": "aa893bcfd65fc6fc58b463ee22408e86"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/app.7e42802.js",
    "revision": "2cbc8aaa0f233acb574123b83e8672e3"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/content/plugin.js.1c6a5aa.js",
    "revision": "610970072dc3ab58e278b82b0f48d3ce"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/index.9d7885d.css",
    "revision": "c3cb911776ab3160642aac4831a0b0a3"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/index.d6961cc.js",
    "revision": "b9656f9e41017c837f056c85d65ec943"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/locked.916cb2e.js",
    "revision": "03655fd7af854d913484b656ffa0e612"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/runtime.1a54ec1.js",
    "revision": "7b37c242fedbdc14998d3c6e3dbdf856"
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
