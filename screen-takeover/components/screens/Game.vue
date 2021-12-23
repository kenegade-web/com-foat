<template lang='pug'>
.game-screen
    header
        img(src='/img/title.png')
    section
        transition(name='fade') 
            ModulesHowTo(v-if='view === "intro"')
            ModulesSelect(v-if='view === "select"')
            ModulesScreens(v-if='view === "start"')
    footer
        ModulesHud
    ModulesBackground
</template>

<script>
import { animations } from '@/assets/js'
import { mapState, mapGetters } from 'vuex'
export default {
    mixins: [animations],
    mounted() {
        this.fadeIn('game-screen')
        this.setStartScreen()
        this.playStartScreen()
    },
    computed: {
        ...mapGetters({}),
        ...mapState(['data', 'view']),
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
            margin-right: -10px
    section
        width: 100vw
    footer
        height: 100%
        width: 100vw
        position: relative
        z-index: 10
</style>