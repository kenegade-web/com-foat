export default {
    // Disable server-side rendering: https://go.nuxtjs.dev/ssr-mode
    target: 'static',


    // Global page headers: https://go.nuxtjs.dev/config-head
    head: {
        title: "FOAT | ShoBreaker",
        meta: [
            { charset: 'utf-8' },
            {
                name: 'viewport',
                content: 'width=device-width, initial-scale=1.0, maximum-scale=1.0,user-scalable=0',
            },
            { name: 'apple-mobile-web-app-capable', content: 'yes' },
            {
                hid: 'description',
                name: 'description',
                content: "The Future Of Awesome Tour Online | ShoBreaker",
            },
        ],
        link: [{ rel: 'icon', type: 'image/x-icon', href: 'favicon.ico' }],
        script: [{
                src: 'js/eventpolyfill.js',
                defer: true,
            }, // {
            //src: 'https://elevuxdev.com/xureal-scripts/xureal-ext.js',
            //defer: true,
            //},
        ]
    },

    // Global CSS: https://go.nuxtjs.dev/config-css
    css: ['@/assets/scss/main.scss'],

    // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
    plugins: [{ src: '~/plugins/gameLoader.js' }, { src: `~/plugins/vimeo-player` }],

    passwordProtect: {
        formPath: '/locked',
        password: process.env.PASSWORD,
        tokenSeed: 0o10101,
        queryString: '_pw',
        cookieName: '_password',
        cookie: {
            prefix: '',
            expires: 5
        }
    },

    // Auto import components: https://go.nuxtjs.dev/config-components
    components: {
        dirs: [
            '~/components'
        ]
    },

    // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
    buildModules: [
        // https://go.nuxtjs.dev/tailwindcss
        '@nuxtjs/tailwindcss',
    ],

    // Modules: https://go.nuxtjs.dev/config-modules
    modules: [
        // https://go.nuxtjs.dev/axios
        '@nuxtjs/axios',
        // https://go.nuxtjs.dev/pwa
        '@nuxtjs/pwa',
        'nuxt-password-protect',
        '@nuxtjs/dotenv',
        '~/modules/integrations.js',
    ],

    // Axios module configuration: https://go.nuxtjs.dev/config-axios
    axios: {},

    // PWA module configuration: https://go.nuxtjs.dev/pwa
    pwa: {
        manifest: {
            lang: 'en'
        }
    },
    router: {
        base: process.env.NODE_ENV === 'production' ?
            '/sho-breaker/game' : '/'
    },
    generate: {
        dir: 'game',
    },
    // Build Configuration: https://go.nuxtjs.dev/config-build
    // Build Configuration (https://go.nuxtjs.dev/config-build)
    build: {
        vendor: ['vue-vimeo-player'],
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
}