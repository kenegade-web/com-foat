<template lang='pug'>
.game-screen(:class='view', :key='key')
    ModulesMiniMap(v-if='view === "question"')
    header
        transition(name='fade')
            .start-title(v-if='view === "start"', key='a')
                img(src='img/title.png')
            .intro-title(v-if='view === "intro"', key='b')
                h1 How to Play
            .select-title(v-if='view === "select"', key='c')
                h1 Choose Your Category
            .question-title(
                v-if='view === "question"',
                :class='currentCategory',
                key='d'
            )
                h4 category
                h1 {{ category }}
        .end-title(key='e')
            img(src='img/title-end.png')
    section(:class='currentCategory')
        transition(name='fade')
            ModulesHowTo(v-if='view === "intro"')
            ModulesScreens(v-if='view === "start" || view === "question"')
            ModulesEnd(v-if='view === "end"')
    footer
        .device
            img(:src='view === "start" ? "img/device.png" : "img/device-2.png"')
        ModulesHud
    ModulesBackground
    ModulesAudioModule
</template>

<script>
import { animations } from '@/assets/js'
import { mapState, mapGetters } from 'vuex'
export default {
    mixins: [animations],
    mounted() {
        this.fadeIn('.game-screen')
        this.setStart()
        this.playStart()
    },
    computed: {
        ...mapGetters(['category']),
        ...mapState(['view', 'currentCategory', 'restart']),
    },
    data() {
        return {
            key: 100,
        }
    },
    watch: {
        view(view) {
            // this.spinCircle('90')
            if (view === 'intro') {
                this.$nextTick(() => {
                    this.setHowTo()
                    this.playHowTo()
                })
            }
            if (view === 'select') {
                this.handleAudio('play', 'fly_in')
                this.$nextTick(() => {
                    this.setSelect()
                    this.playSelect()
                })
            }
            if (view === 'question') {
                this.$nextTick(() => {
                    this.setQuestion(this.currentCategory)
                    this.setScreens()
                    this.playQuestion(this.currentCategory)
                })
            }
        },
        restart() {
            window.location.reload()
        },
    },
    methods: {
        handleView(val) {
            this.$store.commit('handleView', val)
        },
        handleAudio(mode, id) {
            console.log('mode:' + mode + '; id: ' + id)
            this.$store.dispatch('audio/handleAudio', {
                mode: mode,
                audioId: id,
            })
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
    overflow: hidden
    header
        @include flex-center
        align-items: flex-start
        width: 100vw
        height: 100%
        background: linear-gradient(to bottom, rgb(0 0 0 / 5%) 0%,rgb(0 0 0 / 0%) 100%)
        z-index: 100
        .start-title, .end-title
            img
                max-height: 19vh
                margin-top: 2vh
                margin-right: -10px
        .end-title
            opacity: 0
            display: none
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
            // &.category-1
            //     h1
            //         color: $x-yellow
            //         text-shadow: 0px 0px 14px rgb(0 0 0 / 100%), 0px 0px 40px rgb(255 194 28 / 75%)
            // &.category-2
            //     h1
            //         color: $x-green
            //         text-shadow: 0px 0px 14px rgb(0 0 0 / 100%), 0px 0px 40px rgb(0 187 93 / 75%)
            // &.category-3
            //     h1
            //         color: $x-orange
            //         text-shadow: 0px 0px 14px rgb(0 0 0 / 100%), 0px 0px 40px rgb(255 96 10 / 75%)
            // &.category-4
            //     h1
            //         color: $x-blue
            //         text-shadow: 0px 0px 14px rgb(0 0 0 / 100%), 0px 0px 40px rgb(31 105 255 / 75%)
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
        background: linear-gradient(to top, rgb(0 0 0 / 5%) 0%,rgb(0 0 0 / 0%) 100%)
        background-image: url('~static/img/bg-stage.png')
        background-position: center center
        background-size: cover
        background-repeat: no-repeat
        .device
            position: absolute
            bottom: 9vh
            left: calc(50% - 150px)
            width: 30vw
            max-width: 300px
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .game-screen
        header
            .start-title, .end-title
                width: 92%
                margin-top: 2vh
            .intro-title, .select-title, .question-title
                width: 92%
                margin-top: 4rem
                height: auto
            .select-title, .question-title
                margin-top: 6rem
                h1
                    line-height: 1
                h4
                    display: none
            .question-title
                margin-top: 10vh
        footer
            height: 170%
            margin-top: -30%
            .device
                left: calc(50% - 150px)
                bottom: auto
                margin-top: -2vh
                width: 30vh
                max-width: 300px
    .select footer .device
        max-width: 280px
        left: 50%
        margin-top: -4vh
</style>
