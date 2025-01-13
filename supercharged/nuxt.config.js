export default {
    ssr: false,
    target: 'static',

    head: {
        title: 'Comcast Supercharged',
        htmlAttrs: {
            lang: 'en'
        },
        meta: [
            { charset: 'utf-8' },
            { name: 'viewport', content: 'width=device-width, initial-scale=0.6, maximum-scale=0.6' },
            { hid: 'description', name: 'description', content: '' },
            { name: 'format-detection', content: 'telephone=no' },
            { name: 'robots', content: 'noindex, nofollow' }
        ],
        link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
        script: [{
                src: 'js/star.js',
            },
            {
                src: 'js/rectangleEmitter.js',
            },
        ],
    },

    // css: [],
    styleResources: {
        sass: ['./assets/sass/*.sass'],
    },


    // Auto import
    components: true,

    buildModules: [
        '@nuxtjs/tailwindcss',
    ],
    // googleAnalytics: {
    //     id: 'UA-19874756-8'
    // },
    modules: [
        '@nuxtjs/style-resources',
        '@nuxtjs/axios',
        '~/modules/integrations.js'
    ],
    axios: {
        proxy: false,
        withCredentials: true,
    },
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
                test: /\.(ogg|mp3|wav|mov|mpe?g)$/i,
                loader: "file-loader",
                options: {
                    name: "[path][name].[ext]",
                    esModule: false,
                },
            });
        },

    },
    router: {
        base: process.env.NODE_ENV === 'production' ? '/supercharged/preview' : '/',
    },
    generate: {
        dir: 'preview',
    },
    server: {
        host: '0.0.0.0', // default: localhost
    },
}
