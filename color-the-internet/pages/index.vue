<template lang="pug">
ScreensGame
</template>

<script>
export default {
    middleware: ['password-protect'],
    mounted() {
        let customEase = document.createElement('script')
        customEase.setAttribute('src', '/dist/CustomEase3.min.js')
        document.head.appendChild(customEase)
        this.$store.commit('preloadImages', ['fade-gray.png'])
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
