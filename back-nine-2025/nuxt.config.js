export default {
    ssr: false,
    target: "static",

    head: {
        title: "Comcast Business: Back Nine 2025",
        htmlAttrs: {
            lang: "en",
        },
        meta: [
            { charset: "utf-8" },
            { name: "viewport", content: "width=device-width, initial-scale=0.6, maximum-scale=0.6" },
            { hid: "description", name: "description", content: "" },
            { name: "format-detection", content: "telephone=no" },
            { name: 'csrf-token', content: '{{ csrf_token() }}' },
            { name: 'robots', content: 'noindex, nofollow' },
        ],
        link: [
            { rel: 'icon', type: 'image/x-icon', href: 'CB_Favicon_Color_RGB.svg' },
            { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap' }
            ],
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
        withCredentials: true,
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
        base: process.env.NODE_ENV === "production" ? "/back-nine-2025/preview" : "/",
    },
    generate: {
        dir: "preview",
    },
    server: {
        host: "0.0.0.0", // default: localhost
    },
};
