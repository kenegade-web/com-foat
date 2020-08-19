importScripts('/minions-jumble/game/_nuxt/workbox.6041bd81.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/minions-jumble/game/_nuxt/app.9268213.css",
    "revision": "f53121d85650b831b828d318ca57ac0f"
  },
  {
    "url": "/minions-jumble/game/_nuxt/app.a67c81d.js",
    "revision": "f61ee1248c2ba9e796c25c0df31b07b9"
  },
  {
    "url": "/minions-jumble/game/_nuxt/commons/app.26942e9.js",
    "revision": "2021b8c43bb3af95eb334beebddb75f1"
  },
  {
    "url": "/minions-jumble/game/_nuxt/content.plugin.js.65f1992.js",
    "revision": "b9e883c04fa8c37a67efd5d4738f2f3f"
  },
  {
    "url": "/minions-jumble/game/_nuxt/index.2d785ff.js",
    "revision": "a823be80d2641ca76fe181ce0f33d805"
  },
  {
    "url": "/minions-jumble/game/_nuxt/index.ed2f3e9.css",
    "revision": "3d11acab3eb11cc68602302b8272e596"
  },
  {
    "url": "/minions-jumble/game/_nuxt/pages/locked.f61b7f3.js",
    "revision": "728c93315b5ec741699f82491c850801"
  },
  {
    "url": "/minions-jumble/game/_nuxt/runtime.f09e82f.js",
    "revision": "03a2f2b396087cfea77fa30a199f57b8"
  }
], {
  "cacheId": "foat-minions-jumble",
  "directoryIndex": "/",
  "cleanUrls": false
})

workbox.clientsClaim()
workbox.skipWaiting()

workbox.routing.registerRoute(new RegExp('/minions-jumble/game/_nuxt/.*'), workbox.strategies.cacheFirst({}), 'GET')

workbox.routing.registerRoute(new RegExp('/minions-jumble/game/.*'), workbox.strategies.networkFirst({}), 'GET')
