<template lang='pug'>
.game-screen
    header
        img(src='/img/title.png')
    section
        ModulesScreens
    footer
        ModulesHud
    ModulesCircle
    ModulesBackground
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({}),
        ...mapState(['data']),
    },
    methods: {
        handleView(val) {
            this.$store.commit('handleView', val)
        },
    },
}
</script>

<style lang='sass' scoped>
.game-screen
    @include full
    @include flex-center
    @include x-font-bold
    display: grid
    grid-template-rows: 1fr 2fr 1fr
    color: white
    header
        @include flex-center
        width: 100vw
        height: 100%
        background: linear-gradient(to bottom, rgb(0 0 0 / 50%) 75%,rgb(0 0 0 / 5%) 100%)
        img
            max-height: 18vh
            margin-top: -2.5vh
    section
        width: 100vw
        z-index: 1
    footer
        height: 100%
        width: 100vw
</style>