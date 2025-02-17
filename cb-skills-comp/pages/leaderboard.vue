<template lang="pug">
.leaderboard-screen
  include ../assets/pug/index
  header
    .logos
      img.cb-logo.cursor(src="QfG-Logo.svg" @click="goHome")
      img.cb-logo(src="cb-flag-lockup.svg")
  Leaderboard
  footer
    img(src='cb-kn-logo.png')
  .bg
</template>
<script>
import gsap from 'gsap'
export default {

  methods: {
    goHome() {
      window.location = '/quest-for-gold/game'
    },
  }
}
</script>
<style lang="sass" scoped>
.leaderboard-screen
    @include flex-center-absolute
    @include x-font
    display: grid
    grid-template-rows: 0.5fr 4fr 0.25fr
    overflow: hidden
    color: $cb-black
    section, footer
        @include flex-center-fill
        width: 100dvw
    header
        background: $cb-dark
        min-height: 110px
        z-index: 10
        align-items: center
        h1
            @include x-font-bold
            color: white
            font-size: 86%
            padding-top: 5px
            text-transform: uppercase
        .logos
            display: flex
            justify-content: space-between
            align-items: center
            width: 90%
            margin: auto
            height: 80%
            img
                max-height: 100%
                max-width: 300px
                &:last-child
                    margin-top: 10px
                &.cursor
                    cursor: pointer 
.bg
    @include flex-center-absolute
    background-image: url(~static/athlete-parade.jpg)
    background-color: $cb-dark
    background-size: cover
    z-index: 1
@media screen and (max-width: 1080px)
    .leaderboard-screen
        header
            .logos
                img
                    max-width: 240px
                    &:last-child
                        margin-top: 15px

</style>
