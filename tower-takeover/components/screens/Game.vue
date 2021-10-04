<template lang="pug">
.game-screen
    Overlay
    ScreensIntro
</template>

<script>
export default {
    mounted() {
        this.preloadImages(['crowd-far.png'])
    },
    methods: {
        preloadImages(val) {
            let imgs = []
            val.forEach((img) => imgs = [...imgs, `../_nuxt/assets/img/${img}`])
            imgs.forEach((path) => new Image().src = path)
        }
    },
}
</script>

<style lang="sass">
.game-screen
    @include flex-center
    @include x-font
    background: $tt-gray
    color: $tt-white
</style>