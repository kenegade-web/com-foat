<template lang='pug'>
.main-screen
    header
        p Move That Mobile
    section
        ModulesGame
    footer
        p o_o
    ModulesAudio
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '../assets/gsap'

export default {
    mixins: [animations],
    computed: { ...mapGetters({}), ...mapState(['view']) },
    watch: {
        // gsap watcher
        play(val) {
            if (val) {

            }
        }
    }
}
</script>

<style lang='sass' scoped>
.main-screen
    @include flex-center-absolute
    @include x-font
    display: grid
    grid-template-rows: 1fr 4fr 1fr
    overflow: hidden
    header, section, footer
        @include flex-center-fill
        width: 100vw
        z-index: 10
        & > div
            max-width: 1280px
</style>