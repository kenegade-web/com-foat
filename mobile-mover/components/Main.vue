<template lang='pug'>
.main-screen(:class='view')
    header(:class="{nobg: view !== 'game' }")
        ModulesAudio
        h1(v-if='view === "game" && isEvent') Mobile Challenger Game
        h1(v-if='view === "game" && !isEvent') Mobile Challenger
    section
        ModulesIntro(v-if='view === "intro"  && isEvent')
        ModulesMissionIntro(v-if='view === "intro" && !isEvent')
        ModulesGame(v-if='view === "game"')
        ModulesOutro(v-if='view === "outro"')
    footer(v-if='view === "game"  && isEvent')
        ModulesTimer(v-if='view === "game"')
    ModulesBackground
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '../assets/gsap'

export default {
    middleware: ['password-protect'],
    mixins: [animations],
    computed: { ...mapGetters({}), ...mapState(['view', 'animate', 'isEvent']) },
    mounted() {
      this.$store.commit('setQuestions')
      this.$store.commit('setRandomEmail')
      this.$nextTick(() => {
        this.$store.dispatch('getLeaderboard')
      })
        this.playIntro()
    },
    watch: {
        // gsap watcher
        view(val) {
            if (val === 'game') {
                this.$nextTick(() => {
                    this.setBoard()
                    this.playBoard()

                })
            }
        },
        animate(val) {
            if (val === 'move') {
                this.$nextTick(() => {
                    this.moveSpace()
                })
            }
            if (val === 'space') {
                this.$nextTick(() => {
                    this.updateSpace()
                })
            }
            if (val === 'intro') {
                this.$nextTick(() => {
                    this.playIntro()
                })
            }
            if (val === 'hideIntro') {
                this.$nextTick(() => {
                    this.hideIntro()
                })
            }
            if (val === 'buttons') {
                this.$nextTick(() => {
                    this.playButtons()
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
    display: grid
    grid-template-rows: 0.25fr 5fr 1fr
    overflow: hidden
    color: $xm-black
    &.event
        grid-template-rows: 0.25fr 5fr 0.75fr
    header, section, footer
        @include flex-center-fill
        width: 100vw
    header
        background: url(~/static/img/mobile-challenge-grad.png) no-repeat center center
        &.nobg
          background: none
        background-size: cover
        min-height: 55px
        z-index: 10
        h1
            @include x-font-bold
            color: white
            font-size: 86%
            padding-top: 5px
            font-style: italic
        .logo
            width: 100%
            max-width: 300px
            padding-bottom: 15px
    section
        padding: 1rem 0
        z-index: 12
    footer
        background: linear-gradient(169deg, #CECBEF, #ffffff)
        min-height: 50px
        z-index: 10
//


@media only screen and (min-device-width: 320px) and (max-device-width: 1024px) and (max-device-height: 700px) and (orientation: landscape)
    .main-screen
        grid-template-rows: 0.5fr 6fr 0.5fr
        &.game
            grid-template-rows: 0.3fr 2.6fr 0.3fr
            header
                min-height: auto
                .logo
                    height: 80px
                    padding: 0
                    margin-top: 10px
                    z-index: 1
            header
                order: 1
            section
                order: 2
            footer
                order: 3
                .timer
                  .text-wrap
                    display: flex
                    .time-title
                      margin-right: 2rem


@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .main-screen
        grid-template-rows: 0.75fr 5fr 1fr
        overflow-y: visible
        header
            min-height: auto
            .logo
                max-width: 92%
                padding-bottom: 10px
                z-index: 1
        &.game
            grid-template-rows: 0.33fr 5fr 0.75fr
            header
                order: 1
            section
                order: 2
            footer
                padding-top: 1.5rem
                order: 3

</style>
