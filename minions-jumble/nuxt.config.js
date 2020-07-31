/* eslint-disable prettier/prettier */
require('dotenv').config()

const pkg = require('./package')
const path = require('path')
const PurgecssPlugin = require('purgecss-webpack-plugin')
const glob = require('glob-all')

class TailwindExtractor {
    static extract(content) {
        return content.match(/[A-z0-9-:\/]+/g) || [];
    }
}
module.exports = {
    /*
     ** Nuxt rendering mode
     ** See https://nuxtjs.org/api/configuration-mode
     */
    mode: 'spa',
    /*
     ** Nuxt target
     ** See https://nuxtjs.org/api/configuration-target
     */
    target: 'static',
    /*
     ** Headers of the page
     ** See https://nuxtjs.org/api/configuration-head
     */
    head: {
        title: process.env.npm_package_name || '',
        meta: [
            { charset: 'utf-8' },
            { name: 'viewport', content: 'width=device-width, initial-scale=1' },
            {
                hid: 'description',
                name: 'description',
                content: process.env.npm_package_description || '',
            },
        ],
        link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
    /*
     ** Global CSS
     */
    css: [
        '@/assets/scss/main.scss'
    ],
    /*
     ** Plugins to load before mounting the App
     ** https://nuxtjs.org/guide/plugins
     */
    /*
     ** Plugins to load before mounting the App
     */
    plugins: [
        'plugins/numberFormat.js'
    ],
    /*
     ** Auto import components
     ** See https://nuxtjs.org/api/configuration-components
     */
    components: {
        dirs: [
            '~/components',
            {
                path: '~/components/screens',
                prefix: 'Screens'
            },
            {
                path: '~/components/ui',
                prefix: 'Ui'
            }
        ]
    },
    /*
     ** Nuxt.js dev-modules
     */
    buildModules: [
        // // Doc: https://github.com/nuxt-community/eslint-module
        // '@nuxtjs/eslint-module',
        // Doc: https://github.com/nuxt-community/nuxt-tailwindcss
        '@nuxtjs/tailwindcss',
    ],
    /*
     ** Nuxt.js modules
     */
    modules: [
        // Doc: https://axios.nuxtjs.org/usage
        '@nuxtjs/axios',
        '@nuxtjs/pwa',
        '@nuxt/content',
        'nuxt-password-protect',
        '@nuxtjs/dotenv',
        '~/modules/integrations.js',
    ],
    content: true,
    /*
     ** Axios module configuration
     ** See https://axios.nuxtjs.org/options
     */
    axios: {},
    router: {
        base: process.env.NODE_ENV === 'production' ?
            '/minions-jumble/game' : '/'
    },
    generate: {
        dir: 'game',
    },
    /*
     ** Build configuration
     ** See https://nuxtjs.org/api/configuration-build/
     */
    build: {
        extractCSS: true,
        postcss: [
            require('tailwindcss')('./tailwind.config.js'),
            require('autoprefixer')
        ],
        css: [
            '@/assets/scss/main.scss'
        ]
    },

    telemetry: false
}