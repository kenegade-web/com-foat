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
        title: 'FOAT | Trolls Trivia',
        meta: [
            { charset: 'utf-8' },
            { name: 'viewport', content: 'width=device-width, initial-scale=1.0, maximum-scale=1.0,user-scalable=0' },
            { name: 'apple-mobile-web-app-capable', content: 'yes' },
            {
                hid: 'description',
                name: 'description',
                content: 'The Future Of Awesome Tour Online',
            },
        ],
        link: [{ rel: 'icon', type: 'image/x-icon', href: '/imgs/favicon.ico' }],
    },
    /*
     ** Global CSS
     */
    css: [
        '@/assets/scss/main.scss'
    ],
    loading: { color: '#3B8070' },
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
    passwordProtect: {
        formPath: '/locked',
        password: process.env.PASSWORD,
        tokenSeed: 0101010,
        queryString: '_pw',
        cookieName: '_password',
        cookie: {
            prefix: '',
            expires: 5
        }
    },

    components: true,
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
        'nuxt-password-protect',
        '@nuxtjs/dotenv',
        '~/modules/integrations.js',
    ],
    /*
     ** Axios module configuration
     ** See https://axios.nuxtjs.org/options
     */
    axios: {},
    router: {
        base: process.env.NODE_ENV === 'production' ?
            '/trolls-trivia/game' : '/'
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
        ],
    },
    telemetry: false
}