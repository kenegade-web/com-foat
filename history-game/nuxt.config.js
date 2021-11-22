export default {
    // Disable server-side rendering: https://go.nuxtjs.dev/ssr-mode
    ssr: false,

    // Target: https://go.nuxtjs.dev/config-target
    target: 'static',

    // Global page headers: https://go.nuxtjs.dev/config-head
    head: {
        title: 'FOAT | Catching History',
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
        link: [{ rel: 'icon', type: 'image/x-icon', href: 'imgs/favicon.ico' }, { rel: 'stylesheet', href: 'https://use.typekit.net/bec7jan.css' }],
        script: [{
            src: "https://elevuxdev.com/xureal-scripts/xureal-ext.js",
            defer: true
        }]
    },

    // Global CSS: https://go.nuxtjs.dev/config-css
    styleResources: {
        sass: [
            '@/assets/scss/style.sass'
        ]
    },

    // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
    plugins: ['plugins/arrayShuffler.js'],

    passwordProtect: {
        formPath: '/locked',
        password: process.env.PASSWORD,
        tokenSeed: 1101010,
        queryString: '_pw',
        cookieName: '_password',
        cookie: {
            prefix: '',
            expires: 5
        }
    },

    // Auto import components: https://go.nuxtjs.dev/config-components
    components: true,

    // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
    buildModules: [
        // https://go.nuxtjs.dev/tailwindcss
        '@nuxtjs/tailwindcss',
    ],

    // Modules: https://go.nuxtjs.dev/config-modules
    modules: [
        // https://go.nuxtjs.dev/axios
        '@nuxtjs/axios',
        'nuxt-password-protect',
        '@nuxtjs/style-resources',
        '~/modules/integrations.js'
    ],
    passwordProtect: {
        enabled: true,
        formPath: '/locked',
        password: '59dje!r',
        tokenSeed: 10101010,
        queryString: '_pw',
        cookieName: '_password',
        cookie: {
            prefix: '',
            expires: 5,
        },
    },
    // Axios module configuration: https://go.nuxtjs.dev/config-axios
    axios: {},

    // Build Configuration: https://go.nuxtjs.dev/config-build
    build: {
        loaders: {
            vue: {
                transformAssetUrls: {
                    audio: 'src',
                },
            },
        },
        postcss: {
            preset: {
                autoprefixer: {
                    grid: true,
                },
            },
        },
        extend(config) {
            config.module.rules.push({
                test: /\.ya?ml$/,
                type: 'json',
                use: 'yaml-loader',
            }, {
                test: /\.(ogg|mp3|wav|mpe?g)$/i,
                loader: 'file-loader',
                options: {
                    name: '[path][name].[ext]',
                    esModule: false,
                },
            })
        },
    },
    router: {
        base: process.env.NODE_ENV === 'production' ? '/history-game/game' : '/',
    },
    generate: {
        dir: 'game',
    },
    server: {
        host: '0.0.0.0', // default: localhost
    },
}