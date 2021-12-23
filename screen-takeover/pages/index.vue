<template lang="pug">
ScreensGame
</template>

<script>
export default {
    mounted() {
        let customEase = document.createElement('script')
        customEase.setAttribute('src', '/dist/CustomEase3.min.js')
        document.head.appendChild(customEase)
        // let morphSVG = document.createElement('script')
        // morphSVG.setAttribute('src', '/dist/MorphSVGPlugin3.min.js')
        // document.head.appendChild(morphSVG)
        let pug = '../../assets/pug/index'
    },
}
</script>

<style lang="sass">
body
    overflow: hidden
    background: $st-black
    user-select: none
img
    user-drag: none
</style>
