importScripts('/your-wireless/game/_nuxt/workbox.4c4f5ca6.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/your-wireless/game/_nuxt/app.2063b30.js",
    "revision": "84c8aa9f459d8673e0314f47397bbb47"
  },
  {
    "url": "/your-wireless/game/_nuxt/app.de9fb9a.css",
    "revision": "5618e7321363a0cbc7d4147d44549da1"
  },
  {
    "url": "/your-wireless/game/_nuxt/commons/app.244d59f.js",
    "revision": "461cde00d9abb1f9f6748f19ac8f34f3"
  },
  {
    "url": "/your-wireless/game/_nuxt/index.a7502bc.js",
    "revision": "3d512810ef9a02359c009948fb67998e"
  },
  {
    "url": "/your-wireless/game/_nuxt/index.c9f376c.css",
    "revision": "0e3cdbb69eceaa9087194b22b8286983"
  },
  {
    "url": "/your-wireless/game/_nuxt/runtime.c437711.js",
    "revision": "997631d3b0e839429d8cf3053528ae40"
  },
  {
    "url": "/your-wireless/game/_nuxt/vendors~app.9ec1405.js",
    "revision": "39645c8c2efd4b5ce6f1afcd4d939179"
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
