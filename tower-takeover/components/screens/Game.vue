<template lang="pug">
.game-screen
    Overlay
    transition(name='fade')
        ScreensOutside(v-if='view === "start"')
    transition(name='fade')
        ScreensInside(v-if='view === "intro"')
</template>

<script>
import { mapState } from 'vuex'
export default {
    mounted() {
        this.preloadImages(['crowd-far.png'])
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
    },
}
</script>

<style lang="sass">
.game-screen
    @include flex-center
    @include full
    @include x-font
    background: $tt-gray
    color: $tt-white
</style>