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
        img(src='img/cb9-cb-logo.png')
    ModulesBackground
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '../assets/gsap'

export default {
    middleware: ['password-protect'],
    mixins: [animations],
    computed: { ...mapGetters({}), ...mapState(['view', 'howto', 'showForm', 'playVideo', 'preNext', 'watched', 'buffered']) },
    mounted() {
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
                })
            }
        },
        playVideo(val) {
            if (val === true) {
                this.$nextTick(() => {
                    this.playBoard()
                })
            }
        },
        watched(val) {
            if (val === true) {
                this.$nextTick(() => {
                    this.playQuestion()
                    setTimeout(() => {
                        this.$store.commit('handleWatched', false)
                        this.$store.commit('handleBuffered', false)
                        this.$store.commit('handlePreNext', false)
                    }, 2500)
                })
            }
        },
        buffered(val) {
            if (val === true) {
                this.view !== 'intro' && this.playNext()
            }
        },
        preNext(val) {
            if (val === true) {
                this.playPreNext()
            }
        },
        howto(val) {
            if (val === true) {
                this.$nextTick(() => {
                    this.playHowto()
                })
            }
        },
        showForm(val) {
            if (val === false) {
                this.$nextTick(() => {
                    this.playHowto()
                })
            }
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
    height: 100dvh
    overflow: hidden
    color: $cb9-black
    header, section, footer
        @include flex-center-fill
        width: 100dvw
    header
        background: $cb9-dark
        min-height: 110px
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
                max-height: 100%
    section
        container-type: inline-size
        padding-top: 1rem
        z-index: 12
    footer
        background: transparent
        z-index: 10
        justify-content: flex-start
        img
            max-height: 60px
            margin-bottom: 5px
//

@media (max-width: 980px)
.main-screen
        section
            width: 96dvw
            margin: auto
@media only screen and (max-height: 650px) and (min-width: 1000px)
    .main-screen
        section
            align-items: flex-start

// @media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
//     .main-screen
//         header
//         section
//         footer

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .main-screen
        grid-template-rows: 0.5fr 5fr 0fr
        header
            min-height: 140px
            .logos
                max-height: 76%
        footer
            justify-content: center
            img
                max-height: 70px


</style>
