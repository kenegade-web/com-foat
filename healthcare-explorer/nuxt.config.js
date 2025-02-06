export default {
    ssr: false,
    target: "static",

    head: {
        title: "Healthcare Explorer",
        htmlAttrs: {
            lang: "en",
        },
        meta: [
            { charset: "utf-8" },
            { name: "viewport", content: "width=device-width, initial-scale=1" },
            { hid: "description", name: "description", content: "" },
            { name: "format-detection", content: "telephone=no" },
            { name: 'csrf-token', content: '{{ csrf_token() }}' },
            { name: 'robots', content: 'noindex, nofollow' },
        ],
        link: [{ rel: "icon", type: "image/x-icon", href: process.env.NODE_ENV === 'production' ? './favicon.png' : '/favicon.png'}],
        script: [
            { type: "text/javascript", src: process.env.NODE_ENV === 'production' ? './player.js' : '/player.js' }
        ]
    },

    // css: [],
    styleResources: {
        sass: ["./assets/sass/*.sass"],
    },

    plugins: [],

    // Auto import
    components: true,

    buildModules: ["@nuxtjs/tailwindcss"],

    modules: [
        "@nuxtjs/style-resources",
        'nuxt-password-protect',
        '~/modules/integrations.js',
        '@nuxtjs/axios',
    ],
    // Axios module configuration: https://go.nuxtjs.dev/config-axios
    axios: {
        // baseUrl: 'http://api.monkeys.test',
        baseUrl: 'https://game-api.xcentercentral.com',
        proxy: false,
        credentials: true,
    },

    passwordProtect: {
        enabled: false,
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

    build: {
        postcss: {
            preset: {
                autoprefixer: {
                    grid: true,
                },
            },
        },
        sass: {
            silenceDeprecations: ['legacy-js-api'],
        },
        extend(config) {
            config.module.rules.push({
                test: /\.ya?ml$/,
                type: "json",
                use: "yaml-loader",
            }, {
                test: /\.(ogg|mp3|wav|mpe?g)$/i,
                loader: "file-loader",
                options: {
                    name: "[path][name].[ext]",
                    esModule: false,
                },
            });
        },
    },
    router: {
        // base: process.env.NODE_ENV === "production" ? "/solutions-explorer/escape" : "/",
        base: process.env.NODE_ENV === "production" ? "/healthcare-explorer/preview" : "/",
    },
    generate: {
        dir: "preview",
    },
    server: {
        host: "0.0.0.0", // default: localhost
    },
};
