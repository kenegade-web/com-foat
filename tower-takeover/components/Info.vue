<template lang='pug'>
.info-screen
    p interstitial works!
</template>

<script>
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
    height: 50%
    top: -100%
    z-index: 18
    p
        margin-top: 25%
</style>