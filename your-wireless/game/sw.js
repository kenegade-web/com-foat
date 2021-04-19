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
    "url": "/your-wireless/game/_nuxt/index.69fe963.js",
    "revision": "cf2a7ed753b61a7bf07c3c8fe0e46fcf"
  },
  {
    "url": "/your-wireless/game/_nuxt/index.6c6eb66.css",
    "revision": "ad6d1be6c93598fd6a55b53449e0e130"
  },
  {
    "url": "/your-wireless/game/_nuxt/runtime.4cd9e10.js",
    "revision": "c9c038cda575c3aa8e320f589b0de0a9"
  },
  {
    "url": "/your-wireless/game/_nuxt/vendors~app.3c2825f.js",
    "revision": "f72ca0c4ac4112c7a5f074ad61ef8a7c"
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
