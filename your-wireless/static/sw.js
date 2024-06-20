importScripts('/your-wireless/game/_nuxt/workbox.4c4f5ca6.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/your-wireless/game/_nuxt/app.2063b30.js",
    "revision": "84c8aa9f459d8673e0314f47397bbb47"
  },
  {
    "url": "/your-wireless/game/_nuxt/app.4cbfccb.css",
    "revision": "539d6bcbdb422742c1b42ca636ecf4a1"
  },
  {
    "url": "/your-wireless/game/_nuxt/commons/app.244d59f.js",
    "revision": "461cde00d9abb1f9f6748f19ac8f34f3"
  },
  {
    "url": "/your-wireless/game/_nuxt/index.6c6eb66.css",
    "revision": "ad6d1be6c93598fd6a55b53449e0e130"
  },
  {
    "url": "/your-wireless/game/_nuxt/index.7344330.js",
    "revision": "6e39c576952e4840a30ceb531a4850d7"
  },
  {
    "url": "/your-wireless/game/_nuxt/runtime.47be228.js",
    "revision": "6247e4da547d429b37a1334b1e9875ea"
  },
  {
    "url": "/your-wireless/game/_nuxt/vendors~app.c854c4e.css",
    "revision": "fab778e8e073446c09a55cd83c321167"
  },
  {
    "url": "/your-wireless/game/_nuxt/vendors~app.d381306.js",
    "revision": "d73509ec78472c20c003c72b566d9aae"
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
