export default {
    ssr: false,
    target: 'static',

    head: {
        title: 'CB Olympics 2024',
        htmlAttrs: {
            lang: 'en'
        },
        meta: [
            { charset: 'utf-8' },
            { name: 'viewport', content: 'width=device-width, initial-scale=0.6' },
            { hid: 'description', name: 'description', content: '' },
            { name: 'format-detection', content: 'telephone=no' },
            { name: 'csrf-token', content: '{{ csrf_token() }}' },
        ],
        link: [{ rel: 'icon', type: 'image/x-icon', href: 'cb-favicon.png' }],
    },

    // css: [],
    styleResources: {
        sass: ['./assets/sass/*.sass'],
    },

    // Auto import
    components: true,

    buildModules: [
        '@nuxtjs/tailwindcss',
        '@nuxtjs/google-analytics'
    ],

    modules: [
        '@nuxtjs/style-resources',
        '@nuxtjs/axios',
    ],

    // Axios module configuration: https://go.nuxtjs.dev/config-axios
    axios: {
        proxy: false,
        withCredentials: true
    },
    // googleAnalytics: {
    //     id: 'UA-19874756-8'
    // },

    build: {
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
                type: "json",
                use: "yaml-loader",
            }, {
                // test: /\.(ogg|mp3|wav|mpe?g)$/i,
                // loader: "file-loader",
                // options: {
                //     name: "[path][name].[ext]",
                //     esModule: false,
                // },
            })
        },
    },
    router() {
        if (process.env.NODE_ENV === 'production') {
            base: '/quest-for-gold/game'
            // base: '/olympics-2024/game'
        } else {
            base: '/'
        }
    },
    generate: {
        dir: 'game',
    },
    server: {
        host: '0.0.0.0', // default: localhost
    },
}