<template lang="pug">
ScreensGame
</template>

<script>
export default {
    mounted() {
        let customEase = document.createElement('script')
        customEase.setAttribute(
            'src',
            process.env.NODE_ENV === 'production'
                ? '/screen-takeover/game/dist/CustomEase3.min.js'
                : '/dist/CustomEase3.min.js'
        )
        document.head.appendChild(customEase)
        this.$store.commit('preloadImages', ['bg-far.jpg'])
    },
}
</script>

<style lang="sass">
body, html
    overflow: hidden
    background: $st-dark
    user-select: none
img
    user-drag: none
</style>
