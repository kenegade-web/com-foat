importScripts('/mobile-mixer/game/_nuxt/workbox.4c4f5ca6.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/mobile-mixer/game/_nuxt/app.4a24207.js",
    "revision": "21cdcedb5fb52ffb54a0944899318f5c"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/app.87e5b96.css",
    "revision": "a81d1d7014590a2a09dcf96d405ddc09"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/commons/app.244d59f.js",
    "revision": "461cde00d9abb1f9f6748f19ac8f34f3"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/index.4426074.css",
    "revision": "906c589509238b5b21f871038b4ec522"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/index.a0c2115.js",
    "revision": "2098b9ba94eea76aee0073a890e24cac"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/runtime.74b85da.js",
    "revision": "d474e13d2a62445d5b9194e002328b31"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/vendors~app.a1094b8.js",
    "revision": "efc6308b48facb1ff93f2bb31dd5cf52"
  },
  {
    "url": "/mobile-mixer/game/_nuxt/vendors~app.c854c4e.css",
    "revision": "fab778e8e073446c09a55cd83c321167"
  }
], {
  "cacheId": "mobile-mixer",
  "directoryIndex": "/",
  "cleanUrls": false
})

workbox.clientsClaim()
workbox.skipWaiting()

workbox.routing.registerRoute(new RegExp('/mobile-mixer/game/_nuxt/.*'), workbox.strategies.cacheFirst({}), 'GET')

workbox.routing.registerRoute(new RegExp('/mobile-mixer/game/.*'), workbox.strategies.networkFirst({}), 'GET')
