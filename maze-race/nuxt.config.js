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
    // Disable server-side rendering (https://go.nuxtjs.dev/ssr-mode)
    ssr: false,
    //ssr: process.env.NODE_ENV === 'production' ? false : true,

    // Global page headers (https://go.nuxtjs.dev/config-head)
    head: {
        title: 'FOAT | Maze Race',
        meta: [
            { charset: 'utf-8' },
            { name: 'viewport', content: 'width=device-width, initial-scale=1' },
            { hid: 'description', name: 'description', content: 'The Future Of Awesome Tour | Maze Race' }
        ],
        link: [
            { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
        ],
        // script: [{
        //     src: "https://elevuxdev.com/xureal-scripts/xureal-ext.js",
        //     defer: true
        // }]
    },

    // Global CSS (https://go.nuxtjs.dev/config-css)
    css: ['@/assets/scss/main.scss'],

    // Plugins to run before rendering page (https://go.nuxtjs.dev/config-plugins)
    plugins: [{ src: '~/plugins/gameLoader.js' },{ src: 'node_modules/nuxtjs-phaser', mode: 'client' }],

    // Auto import components (https://go.nuxtjs.dev/config-components)
    components: {
        dirs: [
            '~/components',
            {
                path: '~/components/ui',
                prefix: 'Ui'
            }
        ]
    },
    // Modules for dev and build (recommended) (https://go.nuxtjs.dev/config-modules)
    buildModules: [
        // https://go.nuxtjs.dev/eslint
        // '@nuxtjs/eslint-module',
        // https://go.nuxtjs.dev/tailwindcss
        '@nuxtjs/tailwindcss'
    ],

    // Modules (https://go.nuxtjs.dev/config-modules)
    modules: [
        // https://go.nuxtjs.dev/axios
        '@nuxtjs/axios',
        // https://go.nuxtjs.dev/content
        '@nuxt/content',
        'nuxt-password-protect',
        '@nuxtjs/dotenv',
        '~/modules/integrations.js',
    ],
    router: {
        base: process.env.NODE_ENV === 'production' ?
            '/maze-race/game' : '/'
    },
    generate: {
        dir: 'game',
    },
    // Axios module configuration (https://go.nuxtjs.dev/config-axios)
    axios: {},

    // Content module configuration (https://go.nuxtjs.dev/config-content)
    content: true,

    // Build Configuration (https://go.nuxtjs.dev/config-build)
    build: {
        extend(config, ctx) {
            config.module.rules.push({
                test: /\.(ogg|mp3|wav|mpe?g)$/i,
                loader: 'file-loader',
                options: {
                    name: '[path][name].[ext]'
                }
            })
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
