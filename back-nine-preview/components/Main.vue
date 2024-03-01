<template lang='pug'>
.main-screen(:class='view')
    header
        .logos
            img(src='img/cb9-top-logos.png')
    section
        ModulesIntro(v-if='view === "intro"')
        ModulesGame(v-if='view === "game"')
        ModulesOutro(v-if='view === "outro"')
    footer
        //- ModulesTimer(v-if='view === "game"')
    ModulesBackground
    //- ModulesAudio
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '../assets/gsap'

export default {
    middleware: ['password-protect'],
    mixins: [animations],
    computed: { ...mapGetters({}), ...mapState(['view', 'animate', 'howto', 'showForm', 'playVideo', 'watched']) },
    mounted() {
        this.$store.commit('setQuestions')
        // this.$store.commit('handleEventId')
        this.$nextTick(() => {
            // this.$store.dispatch('getLeaderboard')
        })
        this.playIntro()
    },
    watch: {
        // gsap watcher
        view(val) {
            if (val === 'game') {
                this.$nextTick(() => {
                    this.setBoard()
                    // this.playBoard()
                    // setTimeout(() => {
                    //     this.$store.commit('handleTimer')
                    // }, 4000)
                })
            }
        },
        playVideo(val) {
            if (val === true) {
                this.$nextTick(() => {
                    this.playBoard()
                    // this.playBoard()
                    // setTimeout(() => {
                    //     this.$store.commit('handleTimer')
                    // }, 4000)
                })
            }
        },
        watched(val) {
            if (val === true) {
                this.$nextTick(() => {
                    this.playQuestion()
                    // this.playBoard()
                    // setTimeout(() => {
                    //     this.$store.commit('handleTimer')
                    // }, 4000)
                })
            }
        },
        howto(val) {
            if (val === true) {
                this.$nextTick(() => {
                    this.playNext()
                })
            }
        },
        showForm(val) {
            if (val === false) {
                this.$nextTick(() => {
                    this.playNext()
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
    grid-template-rows: 0.5fr 5fr 0.25fr
    overflow: hidden
    color: $cb9-black
    header, section, footer
        @include flex-center-fill
        width: 100vw
    header
        background: $cb9-dark
        height: 110px
        z-index: 10
        h1
            color: white
            font-size: 86%
            padding-top: 5px
            text-transform: uppercase
            font-style: italic
        .logos
            max-width: 450px
            height: 80%
            img
                height: 100%
    section
        padding: 1rem 0
        z-index: 12
    footer
        background: $cb9-dark
        height: 50px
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
        grid-template-rows: 1fr 5fr 1fr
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
                order: 3
            section
                order: 2
            footer
                padding-top: 1.5rem
                order: 1


</style>
