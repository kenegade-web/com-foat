<template lang='pug'>
.info-screen
    p interstitial works!
</template>

<script>
import gsap from 'gsap'
import { mapState } from 'vuex'
export default {
    computed: { ...mapState(['questions']) },
}
</script>

<style lang='sass' scoped>
.info-screen
    @include full
    @include flex-center
    background: RGB(255 255 255 / 75%)
    color: $tt-blue
    top: -50%
    z-index: 13
    p
        margin-top: 25%
</style>