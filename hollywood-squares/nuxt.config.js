export default {
    /*
     ** Nuxt rendering mode
     ** See https://nuxtjs.org/api/configuration-mode
     */
    /*
     ** Nuxt target
     ** See https://nuxtjs.org/api/configuration-target
     */
    target: 'static',
    ssr: false,
    /*
     ** Headers of the page
     ** See https://nuxtjs.org/api/configuration-head
     */
    head: {
        title: "FOAT | X's & O's",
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
                content: "The Future Of Awesome Tour Online | X's & O's",
            },
        ],
        link: [{ rel: 'icon', type: 'image/x-icon', href: 'favicon.ico' }],
        // script: [
        //   {
        //     src: 'https://elevuxdev.com/xureal-scripts/xureal-ext.js',
        //     defer: true,
        //   },
        // ],
    },
    /*
     ** Global CSS
     */
    css: ['@/assets/scss/main.scss'],
    /*
     ** Plugins to load before mounting the App
     ** https://nuxtjs.org/guide/plugins
     */
    /*
     ** Plugins to load before mounting the App
     */
    plugins: [{ src: `~plugins/vimeo-player` }],
    /*
     ** Auto import components
     ** See https://nuxtjs.org/api/configuration-components
     */
    components: {
        dirs: [
            '~/components',
            {
                path: '~/components/ui',
                prefix: 'Ui',
            },
            {
                path: '~/components/sidebar-content',
                prefix: 'Sidebar',
            },
        ],
    },
    /*
     ** Nuxt.js dev-modules
     */
    buildModules: ['@sutura/nuxt-pixel-loader', '@nuxtjs/tailwindcss'],
    /*
     ** Nuxt.js modules
     */
    modules: [
        // Doc: https://axios.nuxtjs.org/usage
        '@nuxt/content',
        '@nuxtjs/axios',
        'nuxt-password-protect',
        '@nuxtjs/dotenv',
    ],
    /*
     **use Content directory
     */

    content: true,
    vue: {
        config: {
            devtools: true
        }
    },
    /*
     ** Axios module configuration
     ** See https://axios.nuxtjs.org/options
     */
    axios: {},
    router: {
        base: process.env.NODE_ENV === 'production' ? '/hollywood-squares/game' : '/',
    },
    generate: {
        dir: 'game',
    },
    /*
     ** Build configuration
     ** See https://nuxtjs.org/api/configuration-build/
     */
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
    },
}