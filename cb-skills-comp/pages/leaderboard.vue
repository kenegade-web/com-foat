<template lang="pug">
.leaderboard-screen
    include ../assets/pug/index
    header
        img.cb-logo.cursor(src="players_cb_lockup.png" @click="goHome")
        h1 CB Skills Challenge Leaderboard
    Leaderboard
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
    @include flex-center
    @include x-font
    display: grid
    grid-template-rows: 0.5fr auto
    overflow: hidden
    color: $cb-black
    height: 100vh
    background-image: url(~static/golf-bg-1.jpg)
    background-color: $cb-dark
    background-size: cover
    z-index: 1
    header
        background: color.scale($cb-white, $alpha: -20%)
        backdrop-filter: blur(6px)
        // min-height: 110px
        z-index: 10
        align-items: center
        align-self: flex-start
        display: flex
        justify-content: space-evenly
        h1
            display: none
        img
            max-height: 100%
            max-width: 400px
            &:last-child
                margin-top: 10px
            &.cursor
                cursor: pointer 
    section
        @include flex-center-fill
        width: 100vw
        height: auto
        align-self: start
        margin-top: 2vh

   
.bg
    @include flex-center-absolute

@media screen and (max-width: 1080px)
    .leaderboard-screen
        header
            width: 100vw
            padding: 0 1rem
            img
                max-width: 240px
                &:last-child
                    margin-top: 15px
            h1
                display: block
                color: $cb-dark
                text-align: right
                font-size: 1.2rem
                // padding-top: 5px
                line-height: 1.3
                font-weight: 400
        section
            width: 95vw
            margin: 1vh auto

</style>
