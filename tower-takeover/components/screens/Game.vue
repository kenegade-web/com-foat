<template lang="pug">
.game-screen
    include ../../assets/html/svg
    Overlay
    Hud
    transition(name='fade')
        ScreensOutside(v-if='view === "start"')
        ScreensInside(v-else)
    AudioModule
</template>

<script>
import gsap from 'gsap'
import { mapState } from 'vuex'
export default {
    mounted() {
        this.preloadImages(['crowd-far.png', 'bg-blue.jpg', 'title-top.png'])
        this.fadeIn()
    },
    computed: { ...mapState(['view']) },
    methods: {
        preloadImages(val) {
            let dir =
                process.env.NODE_ENV === 'production'
                    ? '/tower-takeover/game/img/'
                    : '/img/'
            let imgs = []
            val.forEach((img) => (imgs = [...imgs, `${dir}${img}`]))
            imgs.forEach((path) => (new Image().src = path))
        },
        fadeIn() {
            gsap.fromTo(
                '.game-screen',
                { opacity: 0 },
                { opacity: 1, delay: 1, duration: 1 }
            )
        },
    },
}
</script>

<style lang="sass">
.game-screen
    @include flex-center
    @include full
    @include x-font-bold
    background: $tt-gray
    color: $tt-white
    @media(max-width: 745px)
        min-height: 1400px
        max-height: 1400px
</style>
