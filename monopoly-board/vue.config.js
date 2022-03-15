const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  outputDir: './game',
  publicPath: process.env.NODE_ENV === 'production'
  ? '/monopoly-board/game/'
  : '/'
})
