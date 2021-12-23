<template lang='pug'>
.game-screen
    header
        transition(name='fade') 
            .start-title(v-if='view === "start"')
                img(src='/img/title.png')
            .intro-title(v-if='view === "intro"')
                h1 How to Play
                h1.glow How to Play
                h1.shdw How to Play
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
        ...mapState(['view']),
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
        background: linear-gradient(to bottom, rgb(0 0 0 / 50%) 75%,rgb(0 0 0 / 0%) 100%)
        .start-title
            img
                max-height: 18vh
                margin-top: -2.5vh
                margin-right: -10px
        .intro-title
            @include flex-center
            h1
                position: absolute
                font-size: 4rem
                letter-spacing: 0.25rem
                text-transform: uppercase
                &.glow
                    filter: url(#blur2)
                &.shdw
                    text-shadow: 0px 4px 12px $st-black

    section
        width: 100vw
    footer
        height: 100%
        width: 100vw
        position: relative
        z-index: 10
        background: linear-gradient(to top, rgb(0 0 0 / 30%) 75%,rgb(0 0 0 / 05%) 100%)
</style>