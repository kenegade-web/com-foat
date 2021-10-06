<template lang="pug">
.game-screen
    Overlay
    ScreensOutside
</template>

<script>
export default {
    mounted() {
        this.preloadImages(['crowd-far.png'])
    },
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
    @include x-font
    background: $tt-gray
    color: $tt-white
</style>