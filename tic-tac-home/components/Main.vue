<template lang='pug'>
.main-screen(:class='view')
    header
        h1(v-if='view === "game"') Tic Tac Home
        //- .logo(v-if="view !== 'intro' && view !== 'outro'")
        //-     svg
        //-         use(href='#logo')
    section
        ModulesIntro(v-if='view === "intro"')
        ModulesGame(v-if='view === "game"')
        ModulesOutro(v-if='view === "outro"')
    //- footer
        //- ModulesTimer(v-if='view === "game"')
    ModulesBackground
    ModulesAudio
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '../assets/gsap'

export default {
    middleware: ['password-protect'],
    mixins: [animations],
    computed: { ...mapGetters({}), ...mapState(['view', 'animate', 'activeSquare']) },
    mounted() {
        this.$store.commit('setQuestions')
        this.playIntro()
    },
    watch: {
        animate(val) {
            console.log('Animation triggered:', val)
            if (val === 'turnChange') {
                this.$nextTick(() => {
                    console.log('Playing turn change animation')
                    this.playTurnChange()
                })
            }
            if (val === 'move') {
                this.$nextTick(() => {
                    this.moveSpace()
                })
            }
            if (val === 'updateSpace') {
                this.$nextTick(() => {
                    this.updateSpace()
                })
            }
            if (val === 'computerMove') {
                this.$nextTick(() => {
                    this.computerMove()
                })
            }
            if (val === 'showStatus') {
                this.$nextTick(() => {
                  this.playStatus()
                })
            }
            if (val === 'hideStatus') {
                this.$nextTick(() => {
                   this.hideStatus() 
                })
            }
            if (val === 'intro') {
                this.$nextTick(() => {
                    this.playIntro()
                })
            }
            if (val === 'buttons') {
                this.$nextTick(() => {
                    this.playButtons()
                })
            }
            if (val === 'board') {
                this.$nextTick(() => {
                    this.playBoard()
                })
            }
            if (val === 'question') {
                this.$nextTick(() => {
                    this.playQuestion()
                })
            }
            if (val === 'ender') {
                this.$nextTick(() => {
                    this.endAnimate()
                })
            }
            setTimeout(() => this.$store.commit('handleAnimate', ''), 1000)
        }
    }
}
</script>

<style lang='sass' scoped>
.main-screen
    @include flex-center-absolute
    @include x-font
    parent-selector: &
    display: grid
    grid-template-rows: .25fr 5fr 1fr
    overflow: hidden
    color: $xm-black
    header, section, footer
        @include flex-center-fill
        width: 100vw
    header
        background: none
        min-height: 55px
        z-index: 10
        
        h1
            @include x-font-bold
            color: white
            font-size: 86%
            padding-top: 5px
        .logo
            width: 100%
            max-width: 300px
            padding-bottom: 15px
    &.game
        header
            transition: background 10s
            background: $xm-primary
    section
        padding: 1rem 0
        z-index: 12
    footer
        background: #230954
        min-height: 50px
        z-index: 10
//

@media only screen and (max-height: 650px) and (min-width: 1000px)
    .main-screen
        header, footer
            min-height: 0px

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .main-screen
        grid-template-rows: 0.5fr 6fr 0.5fr
        &.game
            grid-template-rows: 0.5fr 8fr 0.5fr
            header
                min-height: auto
                .logo
                    height: 80px
                    padding: 0
                    margin-top: 10px
                    z-index: 1
            header
                order: 3
            section
                order: 2
            footer
                padding-top: 1.5rem
                order: 1

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .main-screen
        grid-template-rows: .5fr 5fr 1fr
        overflow-y: visible
        header
            min-height: auto
            .logo
                max-width: 92%
                padding-bottom: 10px
                z-index: 1
        &.game
            grid-template-rows: 0.5fr 5fr 0.5fr
            header
                order: 1
                h1
                    font-size: 1.5em
            section
                order: 2
                max-height: 80%
            footer
                padding-top: 1.5rem
                order: 1


</style>
