/* eslint-disable prettier/prettier */
require('dotenv').config()

const pkg = require('./package')
const path = require('path')
const PurgecssPlugin = require('purgecss-webpack-plugin')
const glob = require('glob-all')
    // const { static } = require('express')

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
    /*
     ** Nuxt target
     ** See https://nuxtjs.org/api/configuration-target
     */
    target: 'static',
    // ssr: true,
    /*
     ** Headers of the page
     ** See https://nuxtjs.org/api/configuration-head
     */
    head: {
        title: 'FOAT | Starz Quiz',
        meta: [
            { charset: 'utf-8' },
            { name: 'viewport', content: 'width=device-width, initial-scale=1.0, maximum-scale=1.0,user-scalable=0' },
            { name: 'apple-mobile-web-app-capable', content: 'yes' },
            {
                hid: 'description',
                name: 'description',
                content: 'The Future Of Awesome Tour | Starz Quiz',
            },
        ],
        link: [{ rel: 'icon', type: 'image/x-icon', href: 'imgs/favicon.ico' }],
        // script: [{
        //     src: "https://elevuxdev.com/xureal-scripts/xureal-ext.js",
        //     defer: true
        // }]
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
    plugins: [],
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
    node: {
        fs: 'empty'
    },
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
                path: '~/components/screens/outro',
                prefix: 'ScreensOutro'
            },
            {
                path: '~/components/screens/intro',
                prefix: 'ScreensIntro'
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
        ['@nuxtjs/pwa', { workbox: false }],
        '@nuxtjs/tailwindcss',
    ],
    /*
     ** Nuxt.js modules
     */
    modules: [
        // Doc: https://axios.nuxtjs.org/usage
        '@nuxt/content',
        '@nuxtjs/axios',
        'nuxt-password-protect',
        '@nuxtjs/dotenv',
        '~/modules/integrations.js',
    ],
    /*
     **use Content directory
     */

    content: true,
    /*
     ** Axios module configuration
     ** See https://axios.nuxtjs.org/options
     */
    axios: {},
    router: {
        base: process.env.NODE_ENV === 'production' ?
            '/starz-quiz/game' : '/'
    },
    generate: {
        dir: 'game',
    },
    /*
     ** Build configuration
     ** See https://nuxtjs.org/api/configuration-build/
     */
    build: {
        extend(config, ctx) {
            config.module.rules.push({
                    test: /\.(ogg|mp3|wav|mpe?g)$/i,
                    loader: 'file-loader',
                    options: {
                        name: '[path][name].[ext]'
                    }
                }),
                config.node = {
                    fs: 'empty'
                }
        },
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