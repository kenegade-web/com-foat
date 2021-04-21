importScripts('/your-wireless/game/_nuxt/workbox.4c4f5ca6.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/your-wireless/game/_nuxt/app.32ad043.js",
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
    "url": "/your-wireless/game/_nuxt/index.c056d3b.js",
    "revision": "b5166df05ce0d525e14a5f0ce7d112a9"
  },
  {
    "url": "/your-wireless/game/_nuxt/runtime.e9db643.js",
    "revision": "e042bc343725ff3fa818eb9496cf2c5f"
  },
  {
    "url": "/your-wireless/game/_nuxt/vendors~app.587fe1d.js",
    "revision": "db75c4927bc68183457c47be02bb3fbd"
  },
  {
    "url": "/your-wireless/game/_nuxt/vendors~app.c854c4e.css",
    "revision": "fab778e8e073446c09a55cd83c321167"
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
