<template lang='pug'>
.overlay-screen
    .shadow
    transition(name='fade')
        .backdrop(v-show='view === "howto"')
</template>

<script>
import { mapState } from 'vuex'
export default {
    computed: { ...mapState(['view']) },
}
</script>

<style lang='sass' scoped>
.overlay-screen
    position: absolute
    inset: 0
    pointer-events: none
    z-index: 9
    & > div
        position: absolute
        width: 100%
        height: 100%
    .shadow
        background-image: url(~assets/img/overlay-1.png)
        background-size: cover
    .backdrop
        background: rgb(0 0 0 / 0.5)
</style>