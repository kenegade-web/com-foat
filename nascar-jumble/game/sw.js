importScripts('/nascar-jumble/game/_nuxt/workbox.6041bd81.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/nascar-jumble/game/_nuxt/app.28669a2.css",
    "revision": "c255a8951c36f97312f0b0f1a674a3e5"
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
    "url": "/nascar-jumble/game/_nuxt/pages/index.dcc5275.js",
    "revision": "6d3f2b234081c80bbd6b0aa89502c798"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/pages/locked.916cb2e.js",
    "revision": "03655fd7af854d913484b656ffa0e612"
  },
  {
    "url": "/nascar-jumble/game/_nuxt/runtime.2fea2ac.js",
    "revision": "fd1195209d6b7bab7af49702d9f3782b"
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
