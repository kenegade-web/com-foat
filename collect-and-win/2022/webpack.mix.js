const mix = require('laravel-mix');

/*
 |--------------------------------------------------------------------------
 | Mix Asset Management
 |--------------------------------------------------------------------------
 |
 | Mix provides a clean, fluent API for defining some Webpack build steps
 | for your Laravel application. By default, we are compiling the Sass
 | file for the application as well as bundling up all the JS files.
 |
 */
 mix.webpackConfig({
    module: {
        rules: [
            {
                test: /\.ya?ml$/,
                type: 'json', // Required by Webpack v4
                use: 'yaml-loader'
            },
            {
                test: /\.pug$/,
                loader: 'vue-pug-loader'
            }
        ]
    }
})

// mix.css('src/app.css', 'dist')

mix.js('resources/js/app.js', 'public/js')
    .vue({
        "extractStyles": true
      })
    .sass('resources/sass/app.sass', 'public/css')
    .options({
        // globalVueStyles: 'resources/sass/global.sass'
    })

module.exports = {
    // override vscode settings
    settings: {
        'javascript.preferences.quoteStyle': 'single',
        'prettier.jsxSingleQuote': true,
        'prettier.singleQuote': true,
        'prettier.tabWidth': 4,
        'prettier.semi': false,
        'vetur.format.options.tabSize': 4,
        'vetur.ignoreProjectWarning': true,
        'vetur.format.defaultFormatterOptions': {
            'js-beautify-html': {
                wrap_attributes: 'align-multiple'
            }
        }
    }
}