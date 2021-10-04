<template lang='pug'>
.intro-screen
    transition(name='fadeOut')
        .view-1(v-show='!showIntro')
            .center
                .screen-shdw
                .screen-grid
                Towers
            .bottom
                button(@click='zoomIn') Take The Towers
                img(src='/img/crowd-far.png')
            .left
            .right
    transition(name='fadeIn')
        .view-2(v-show='showIntro')
            .center
                .screen-shdw
                .screen-grid
            .bottom
                img(src='/img/crowd-close.png')
            .left
            .right
</template>

<script>
import gsap from 'gsap'
import { mapState } from 'vuex'
export default {
    mounted() {
        this.$parent.preloadImages(['crowd-close.png', 'bg-stage.png'])
    },
    computed: { ...mapState(['showIntro', 'delay']) },
    methods: {
        zoomIn() {
            gsap.to('.view-1', {
                scale: 1,
                y: '21.8%',
                duration: 2.5,
                scale: 1.61,
                // ease: 'expoScale(1, 1.65. power2.inOut)',
                ease: 'circ.out',
                onComplete: () => {
                    this.handleView('next-intro')
                },
            })
            gsap.to('.view-1 .bottom img', {
                y: '-10%',
                width: '80.5%',
                duration: 2.5,
                ease: 'circ.out',
            })
        },
        handleView(val) {
            this.$store.commit('handleView', val)
            setTimeout(() => {
                this.$store.commit('handleDelay')
            }, 500)
        },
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
    grid-template-columns: 1fr 2fr 1fr
    grid-template-rows: 1.5fr 2fr
    width: 100%
    height: 100vh
    .center
        position: relative
        grid-area: 1 / 2 / 2 / 3
        background: lighten($tt-gray, 10)
        .screen-shdw
            position: absolute
            width: 100%
            height: 100%
            background-image: url('/img/screen-shadow.png')
            background-size: 100% 100%
        .screen-grid
            position: absolute
            width: 100%
            height: 100%
            background-image: url('/img/screen-grid-dark.png')
            background-size: 65%
    .bottom
        grid-area: 2 / 1 / 3 / 4
        background-image: url('/img/bg-stage.png')
        background-size: cover
        img
            width: 100%
            position: absolute
            height: auto
            bottom: 0
            z-index: 4
        button
            position: absolute
            border: 2px solid $tt-white
            border-radius: 50px
            padding: 1rem 2.5rem 0.8rem 2.5rem
            z-index: 5
    // .crowd
    //     position: absolute
    //     width: 100%
    //     height: 100%
    //     background-image: url('/img/crowd-far.png')
    //     background-size: 100%
    //     background-repeat: no-repeat
    //     background-position: bottom
    //     z-index: 2
    .left
        grid-area: 1 / 1 / 2 / 2
        background: lighten($tt-gray, 2)
    .right
        grid-area: 1 / 3 / 2 / 4
        background: lighten($tt-gray, 2)
    .left,.right
        position: relative
        background-image: url('/img/bg-blue.jpg')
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
            background-image: url('/img/bg-blue-glow.png')
            background-size: cover
            background-position: 51% 0
            filter: url(#glow2)
            animation: glowFade3 4s infinite
    > div
        @include flex-center
.view-2
    @include screen-grid
    img
        width: 100%
        position: absolute
        height: auto
        bottom: 0
        z-index: 4
</style>