<template lang='pug'>
.intro-screen
    include ../../assets/html/svg
    transition(name='fadeIn')
        .view-2
            .crowd.pointer-events-none
            .center.flex-col
              .category
                h2.text-1xl.text-white.uppercase(v-html="headerText")
                h1.text-2xl.text-white.uppercase(v-html="currentCategory")
              ScreensQuestion
            .bottom
            .left
            .right
</template>

<script>
import gsap from 'gsap'
import { mapState } from 'vuex'
export default {
    mounted() {
        this.$store.dispatch('game/handleQuestion')
    },
    data(){
      return{
        headerText:'CATEGORY'
      }
    },
    methods: {
        zoomIn() {
            gsap.to('.view-1', {
                scale: 1,
                y: '32.4%',
                duration: 2.5,
                scale: 1.6,
                // ease: 'expoScale(1, 1.65. power2.inOut)',
                ease: 'circ.out',
                onComplete: () => {
                    this.handleView('next-intro')
                },
            })
            gsap.set('.view-1 .crowd', {
                xPercent: -50,
                left: '50%',
            })
            gsap.to('.view-1 .crowd', {
                y: '-12%',
                width: '81.5%',
                duration: 2.5,
                ease: 'circ.out',
            })
        }
        // handleView(val) {
        //     this.$store.commit('handleView', val)
        //     setTimeout(() => {
        //         this.$store.commit('handleDelay')
        //     }, 500)
        // },
    },
     computed: {
      currentCategory(){
        return this.$store.state.game.currentCategory
      }
     },
}
</script>

<style lang='sass' scoped>
.intro-screen
    position: relative
    width: 100%
    height: 100%
.view-1, .view-2
    display: grid
    grid-template-columns: 1.5fr 1fr 1fr 1fr 1.5fr
    grid-template-rows: 1fr 1fr 1.5fr 1fr
    width: 100%
    height: 100vh
    .center
        position: relative
        grid-area: 1 / 2 / 3 / 5
        background: lighten($tt-gray, 10)
        .screen-shdw
            position: absolute
            width: 100%
            height: 100%
            background-image: url('~assets/img/screen-shadow.png')
            background-size: 100% 100%
        .screen-grid
            position: absolute
            width: 100%
            height: 100%
            background-image: url('~assets/img/screen-grid-dark.png')
            background-size: 65%
        .screen-glow
            position: absolute
            width: 100%
            height: 98%
            top: 2%
            outline: 14px solid #222
            filter: url(#glow2)
            animation: glowFade2 4s infinite
    .bottom
        grid-area: 3 / 1 / 5 / 6
        background-image: url('~assets/img/bg-stage.png')
        background-size: cover
        button
            border: 2px solid $tt-white
            border-radius: 50px
            padding: 1rem 2.5rem 0.8rem 2.5rem
            z-index: 4
    .crowd
        position: absolute
        width: 100%
        height: 100%
        background-image: url('~assets/img/crowd-far.png')
        background-size: 100%
        background-repeat: no-repeat
        background-position: bottom
        z-index: 2
    .left
        grid-area: 1 / 1 / 3 / 2
        background: lighten($tt-gray, 2)
    .right
        grid-area: 1 / 5 / 3 / 6
        background: lighten($tt-gray, 2)
    .left,.right
        position: relative
        background-image: url('~assets/img/bg-blue.jpg')
        background-size: cover
        background-position: 51% 0
        border: 8px solid rgb(0 0 0 / 50%)
        border-top: 0
        border-bottom: 0
        &:after
            content: ''
            position: absolute
            width: 100%
            height: 100%
            background-image: url('~assets/img/bg-blue-glow.png')
            background-size: cover
            background-position: 51% 0
            filter: url(#glow2)
            animation: glowFade3 4s infinite
    > div
        @include flex-center
.view-2
    @include screen-grid
    .crowd
        background-image: url('~assets/img/crowd-close.png')
#beams-glow
    position: absolute
    height: 100%
    filter: url(#glow)
    animation: glowFade 4s infinite
    svg
        fill: #ffaa00
#beams-shape
    position: absolute
    height: 100%
    svg
        fill: $x-yellow
#tower-glow
    position: absolute
    height: 100%
    filter: url(#glow2)
    opacity: 0.35
    svg
        fill: $tt-white
#tower-shape
    position: absolute
    height: 100%
    svg
        fill: $tt-white
</style>
