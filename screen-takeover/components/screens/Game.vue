<template lang='pug'>
.game-screen(:class='view')
    ModulesMiniMap(v-if='view === "question"')
    header
        transition(name='fade') 
            .start-title(v-if='view === "start"')
                img(src='/img/title.png')
            .intro-title(v-if='view === "intro"')
                h1 How to Play
                h1.glow How to Play
                h1.shdw How to Play
            .select-title(v-if='view === "select"')
                h1 Choose Your Category
                h1.glow Choose Your Category
                h1.shdw Choose Your Category
    section(:class='currentCategory')
        transition(name='fade') 
            ModulesHowTo(v-if='view === "intro"')
            ModulesSelect(v-if='view === "select"')
            ModulesScreens(v-if='view === "start" || view === "question"')
        ModulesQuestion(v-if='view === "question"')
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
        ...mapState(['view', 'currentCategory']),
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
        .intro-title, .select-title
            @include flex-center
            height: 100%
            max-height: 60px
            h1
                position: absolute
                font-size: 3rem
                letter-spacing: 0.25rem
                text-transform: uppercase
                &.glow
                    filter: url(#blur2)
                &.shdw
                    text-shadow: 0px 4px 12px $st-black
        .select-title
            margin-top: 2rem

    section
        width: 100vw
    footer
        height: 100%
        width: 100vw
        position: relative
        z-index: 10
        background: linear-gradient(to top, rgb(0 0 0 / 30%) 75%,rgb(0 0 0 / 05%) 100%)
    &.select
        header
            align-items: flex-start
            background: linear-gradient(to bottom, rgb(0 0 0 / 25%) 75%,rgb(0 0 0 / 0%) 100%)
</style>