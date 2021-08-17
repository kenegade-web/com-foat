export default {
    // Global page headers: https://go.nuxtjs.dev/config-head
    head: {
        title: 'acronym-game',
        meta: [
            { charset: 'utf-8' },
            {
                name: 'viewport',
                content: 'width=device-width, initial-scale=0.6, maximum-scale=0.6, minimum-scale=0.6',
            },
            { hid: 'description', name: 'description', content: '' },
        ],
        link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
        script: [{
            src: "https://elevuxdev.com/xureal-scripts/xureal-ext.js",
            defer: true
        }]
    },
    // Global CSS: https://go.nuxtjs.dev/config-css
    css: ['@/assets/style/scss/main.scss'],
    render: {
        bundleRenderer: {
            shouldPreload: (file, type) => {
                return ['script', 'style', 'font'].includes(type)
            },
        },
    },
    // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
    plugins: [],

    // Auto import components: https://go.nuxtjs.dev/config-components
    components: true,

    // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
    buildModules: [
        // https://go.nuxtjs.dev/eslint
        // '@nuxtjs/eslint-module',
        // https://go.nuxtjs.dev/tailwindcss
        '@nuxtjs/tailwindcss',
    ],
    router: {
        base: '/acronym-game/game',
    },
    // Modules: https://go.nuxtjs.dev/config-modules
    modules: [
        // https://go.nuxtjs.dev/axios
        '@nuxtjs/axios',
        // https://go.nuxtjs.dev/pwa
        '@nuxtjs/pwa',
        'nuxt-password-protect',
        '@nuxtjs/auth-next', ,
        '~/modules/integrations.js',
    ],
    passwordProtect: {
        formPath: '/locked',
        password: '59dje!r',
        tokenSeed: 10101010,
        queryString: '_pw',
        cookieName: '_password',
        cookie: {
            prefix: '',
            expires: 5
        }
    },
    auth: {
        plugins: ['@plugins/axios.js'],
        strategies: {
            cookie: {
                cookie: {
                    name: 'XSRF-TOKEN',
                },
            },
            laravelSanctum: {
                provider: 'laravel/sanctum',
                url: 'https://api.futureofawesometour.com',
                endpoints: {
                    login: {
                        url: '/api/login',
                    },
                },
            },
        },
    },

    // Axios module configuration: https://go.nuxtjs.dev/config-axios
    axios: {
        withCredentials: true,
        baseURL: 'https://games.futureofawesometour.com/',
    },
    proxy: {
        '/laravel': {
            target: 'https://games.futureofawesometour.com',
            pathRewrite: { '^laravel': '/' }
        }
    },
    ssr: false,
    target: 'static',
    router: {
        base: process.env.NODE_ENV === 'production' ? '/acronym-game/game' : '/',
    },
    generate: {
        dir: 'game',
    },

    // PWA module configuration: https://go.nuxtjs.dev/pwa
    pwa: {
        manifest: {
            lang: 'en',
        },
    },

    // Build Configuration: https://go.nuxtjs.dev/config-build
    build: {
        loaders: {
            vue: {
                transformAssetUrls: {
                    audio: 'src'
                }
            }
        },
        extend(config, ctx) {
            config.module.rules.push({
                test: /\.(ogg|mp3|wav|mpe?g)$/i,
                loader: 'file-loader',
                options: {
                    name: '[path][name].[ext]'
                }
            })
        },
        postcss: [
            require('tailwindcss')('./tailwind.config.js'),
            require('autoprefixer'),
        ],
        css: ['@/assets/style/scss/main.scss'],
    },
    // server: {
    //     host: '0.0.0.0', // default: localhost
    // },
}