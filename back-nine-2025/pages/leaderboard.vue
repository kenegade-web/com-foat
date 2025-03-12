<template lang="pug">
.leaderboard-screen
  include ../assets/pug/index
  header
    .logos(@click='goHome')
      img(src='img/cb9-top-logos.png')
  ModulesLeaderboard
  footer
    img(src='img/cb9-cb-logo.png')
  .bg
</template>
<script>

export default {
  methods: {
    goHome() {
      window.location = window.location.origin + '/back-nine-2025/game'
    },
  }
}
</script>
<style lang="sass" scoped>
  .leaderboard-screen
    @include flex-center-absolute
    @include x-font
    display: grid
    grid-template-rows: 0.5fr 5fr 0.25fr
    overflow: hidden
    color: $cb-black
    header, section, footer
        @include flex-center-fill
        width: 100dvw
    header
        background: linear-gradient(90deg, $cb-tertiary, $cb-light, $cb-tertiary)
        min-height: 110px
        z-index: 10
        h1
            color: white
            font-size: 86%
            padding-top: 5px
            text-transform: uppercase
            font-style: italic
        .logos
            max-width: 450px
            height: 80%
            img
                max-height: 100%
    .bg
      @include flex-center-absolute
      background-color: $cb-dark
      background-size: cover
      z-index: 1
      background-image: url(~static/img/sawgrass_17_fromsite.webp)

</style>
