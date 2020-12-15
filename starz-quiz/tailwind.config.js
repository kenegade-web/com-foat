/*
 ** TailwindCSS Configuration File
 **
 ** Docs: https://tailwindcss.com/docs/configuration
 ** Default: https://github.com/tailwindcss/tailwindcss/blob/master/stubs/defaultConfig.stub.js
 */
module.exports = {
    purge: [
        './pages/**/*.html',
        './pages/**/*.vue',
        './pages/**/*.jsx',
        './components/**/*.vue',
    ],
    theme: {
        extend: {
            width: {
                '36': '9rem',
                '60': '15rem',
                '76': '19rem',
            },
            height: {
                '36': '9rem',
                '52': '12.4rem',
                '65': "17.5rem",
                '76': '19rem',
                '75': '75vh',
            },
            margin: {
                '-76': '-19rem',
                '76': '19rem',
                '-96': '-24rem',
                '96': '24rem',
            },
            fontSize: {
                '_9xl': '1.1rem',
                '1xl': '1.2rem',
                '2_5xl': '1.675rem',
                '7xl': '4.5rem',
                '8xl': '5rem',
                '9xl': '5.5rem',
                '10xl': '6rem',
                '12xl': '5em',
                '15xl': '7em',
            },
            backgroundColor: {
                'bg-red-900': "#c53030"
            },
        }
    },
    variants: {
        height: ['responsive', 'hover', 'focus'],
    },
    plugins: [
        require('tailwindcss-animatecss')({
            settings: {
                animatedSpeed: 1000,
                heartBeatSpeed: 1000,
                hingeSpeed: 2000,
                bounceInSpeed: 750,
                bounceOutSpeed: 750
            },
            variants: [],
        }),
    ],
    purge: {
        // Learn more on https://tailwindcss.com/docs/controlling-file-size/#removing-unused-css
        enabled: process.env.NODE_ENV === 'production',
        content: [
            'components/**/*.vue',
            'layouts/**/*.vue',
            'pages/**/*.vue',
            'plugins/**/*.js',
            'nuxt.config.js'
        ]
    },
    future: {
        removeDeprecatedGapUtilities: true,
        purgeLayersByDefault: true,
    }
}