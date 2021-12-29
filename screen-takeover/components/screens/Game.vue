<template lang='pug'>
.game-screen(:class='view')
    ModulesMiniMap(v-if='view === "question"')
    header
        transition(name='fade') 
            .start-title(v-if='view === "start"')
                img(src='/img/title.png')
            .intro-title(v-if='view === "intro"')
                h1 How to Play
            .select-title(v-if='view === "select"')
                h1 Choose Your Category
            .question-title(
                v-if='view === "question"',
                :class='currentCategory'
            )
                h1 {{ category }}
    section(:class='currentCategory')
        transition(name='fade') 
            ModulesHowTo(v-if='view === "intro"')
            ModulesScreens(v-if='view === "start" || view === "question"')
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
        ...mapGetters(['category']),
        ...mapState(['view', 'currentCategory']),
    },
    watch: {
        view(view) {
            this.spinCircle('90')
            if (view === 'select') {
                this.$nextTick(() => {
                    this.setSelect()
                    this.playSelect()
                })
            }
            if (view === 'intro') {
                this.$nextTick(() => {
                    this.setHowTo()
                    this.playHowTo()
                })
            }
            if (view === 'question') {
                this.$nextTick(() => {
                    this.setQuestionScreen(this.currentCategory)
                    this.setScreens()
                    this.playFlashes()
                    this.playQuestionScreen()
                })
            }
        },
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
        .intro-title, .select-title, .question-title
            @include flex-center
            height: 100%
            max-height: 60px
            h1
                position: absolute
                font-size: 3rem
                letter-spacing: 0.25rem
                text-transform: uppercase
                text-shadow: 0px 0px 14px rgb(0 0 0 / 100%), 0px 0px 40px rgb(255 255 255 / 75%)
            &.category-1
                h1
                    color: $x-yellow
                    text-shadow: 0px 0px 14px rgb(0 0 0 / 100%), 0px 0px 40px rgb(255 194 28 / 75%)
            &.category-2
                h1
                    color: $x-green
                    text-shadow: 0px 0px 14px rgb(0 0 0 / 100%), 0px 0px 40px rgb(0 187 93 / 75%)
            &.category-3
                h1
                    color: $x-orange
                    text-shadow: 0px 0px 14px rgb(0 0 0 / 100%), 0px 0px 40px rgb(255 96 10 / 75%)
            &.category-4
                h1
                    color: $x-blue
                    text-shadow: 0px 0px 14px rgb(0 0 0 / 100%), 0px 0px 40px rgb(31 105 255 / 75%)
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