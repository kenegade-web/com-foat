<template lang='pug'>
.game-screen(:class='view')
    .stats
        p score: {{ currentScore }}
        p category: {{ currentCategory[currentCategory.length - 1] }}
        p level: {{ currentLevel }}
        p complete: {{ categoryComplete + "" }}
        p incomplete: {{ categoryIncomplete + "" }}
    ModulesMiniMap(v-if='view === "question"')
    header
        transition(name='fade') 
            .start-title(v-if='view === "start"', key='A')
                img(src='/img/title.png')
            .intro-title(v-if='view === "intro"', key='B')
                h1 How to Play
            .select-title(v-if='view === "select"', key='C')
                h1 Choose Your Category
            .question-title(
                v-if='view === "question"',
                :class='currentCategory',
                key='D'
            )
                h4 category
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
        this.setStart()
        this.playStart()
    },
    computed: {
        ...mapGetters(['category']),
        ...mapState([
            'view',
            'currentCategory',
            'currentLevel',
            'currentScore',
            'categoryComplete',
            'categoryIncomplete',
        ]),
    },
    watch: {
        view(view) {
            this.spinCircle('90')
            if (view === 'intro') {
                this.$nextTick(() => {
                    this.setHowTo()
                    this.playHowTo()
                })
            }
            if (view === 'select') {
                this.$nextTick(() => {
                    this.setSelect()
                    this.playSelect()
                })
            }
            if (view === 'question') {
                this.$nextTick(() => {
                    this.setQuestion(this.currentCategory)
                    this.setScreens()
                    this.playFlashes()
                    this.playQuestion(this.currentCategory)
                })
            }
            if (view === 'end') {
                this.$nextTick(() => {
                    console.log('endgame')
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
        align-items: flex-start
        width: 100vw
        height: 100%
        background: linear-gradient(to bottom, rgb(0 0 0 / 50%) 75%,rgb(0 0 0 / 0%) 100%)
        .start-title
            img
                max-height: 19vh
                margin-top: 2vh
                margin-right: -10px
        .intro-title, .select-title, .question-title
            @include flex-center
            position: absolute
            height: 100%
            width: 100vw
            max-height: 60px
            margin-top: 10vh
            h4
                @include x-font
                font-size: 1.65rem
                margin-top: -5.5rem
                text-transform: uppercase
            h1
                position: absolute
                margin-top: 0.35rem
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
        .intro-title, .question-title
            h1
                font-size: 3.35rem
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
            background: linear-gradient(to bottom, rgb(0 0 0 / 25%) 75%,rgb(0 0 0 / 0%) 100%)
// dev
.stats
    position: absolute
    top: 0
    left: 0
    text-transform: uppercase
    font-size: 1rem
    text-align: left
    padding: 0.2rem 0.4rem
</style>