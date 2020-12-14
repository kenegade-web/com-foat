importScripts('/minions-jumble/game/_nuxt/workbox.6041bd81.js')

workbox.precaching.precacheAndRoute([
  {
    "url": "/minions-jumble/game/_nuxt/app.2c0a92e.js",
    "revision": "95586b4100f8d2f0a8a1c81b4a8ab155"
  },
  {
    "url": "/minions-jumble/game/_nuxt/app.6de438a.css",
    "revision": "bd0342b74413c718547d81cddfc31ee6"
  },
  {
    "url": "/minions-jumble/game/_nuxt/commons/app.880cfe7.js",
    "revision": "04bdec423cba62d71fbf751e00cd7194"
  },
  {
    "url": "/minions-jumble/game/_nuxt/content.plugin.js.6e8d610.js",
    "revision": "f427fc483c4231291aca27835b892de4"
  },
  {
    "url": "/minions-jumble/game/_nuxt/index.45cd103.js",
    "revision": "d427e9011aa735fea5bc66860d2f166a"
  },
  {
    "url": "/minions-jumble/game/_nuxt/index.95f1218.css",
    "revision": "d10ae8e2580d4b31f700d8612d6690c5"
  },
  {
    "url": "/minions-jumble/game/_nuxt/pages/locked.e61fe54.js",
    "revision": "9aac9c761d76e6fe493737bcdbb26768"
  },
  {
    "url": "/minions-jumble/game/_nuxt/runtime.488e4b3.js",
    "revision": "7b648f7fcff15005226cb973d8408e18"
  },
  {
    "url": "/minions-jumble/game/_nuxt/vendors~app.2102936.js",
    "revision": "f931c272c18dbf9bf35cddaaacf1d054"
  },
  {
    "url": "/minions-jumble/game/_nuxt/vendors~app.ecda770.css",
    "revision": "0dc6f55b958bfa836fd88d283cb53bc5"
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
