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
        background: linear-gradient(to bottom, rgb(0 0 0 / 50%) 75%,rgb(0 0 0 / 5%) 100%)
        img
            max-height: 300px
    section
        z-index: 1
    footer
        height: 100%
</style>