export default {
    ssr: false,
    target: "static",

    head: {
        title: "Love That Mobile",
        htmlAttrs: {
            lang: "en",
        },
        meta: [
            { charset: "utf-8" },
            { name: "viewport", content: "width=device-width, initial-scale=0.6" },
            { hid: "description", name: "description", content: "" },
            { name: "format-detection", content: "telephone=no" },
            { name: 'csrf-token', content: '{{ csrf_token() }}' },
        ],
        link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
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
        proxy: false,
        withCredentials: false,
        baseURL: 'https://game-api.xcentercentral.com',
        xsrfCookieName: 'XSRF-TOKEN',
        xsrfHeaderName: 'X-XSRF-TOKEN'
    },
    googleAnalytics: {
        // id: 'UA-19874756-8'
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
        base: process.env.NODE_ENV === "production" ? "/love-that-mobile/game" : "/",
    },
    generate: {
        dir: "game",
    },
    server: {
        host: "0.0.0.0", // default: localhost
    },
};
