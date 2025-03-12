<template lang='pug'>
.main-screen(:class='[view, {freeze}]')
    header
        .logos(@click='reload')
            img(src='img/cb9-top-logos.png')
        Transition(name='fade')
            .tally(v-if='showTally')
                .title score
                .number {{ score }}
    ModulesLeaderboard(v-if='viewLeader')
    section(v-else-if="view == 'golf'")
        ModulesBonusGameIntro(v-if='gamePart === "intro"')
        ModulesBonusGame(v-if='gamePart === "game"')
        ModulesBonusOutro(v-if='gamePart === "outro"')
        ModulesBonusHowTo(v-if='gamePart === "howto"')
    section(v-else)
        ModulesIntro(v-if='view === "intro"')
        ModulesGame(v-if='view === "game"')
        ModulesOutro(v-if='view === "outro"')
    footer(v-if='view === "golf"')
        ModulesBonusAim(v-if='gamePart === "action"  && !golfVideo')
    footer(v-else)
        img( src='img/cb9-cb-logo.png' @click='handleLeader')
    ModulesBonusGolfVideo(v-if='gamePart === "action" && view === "golf" && golfVideo')
    ModulesBonusGolfGame(v-if='gamePart === "action" && view === "golf" && !golfVideo')
    ModulesBackground
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '../assets/gsap'

export default {
    middleware: ['password-protect'],
    mixins: [animations],
    computed: {
        ...mapGetters(['questionData']),
        ...mapState(['view', 'freeze', 'animate', 'howto', 'showForm', 'playVideo', 'preNext', 'watched', 'buffered', 'score', 'swings', 'question', 'showTally', 'caddy', 'dev', 'viewLeader', 'gamePart', 'golfVideo'])
    },
    mounted() {
        // this.$store.commit('handleEventId')
        this.$nextTick(() => {
            // this.$store.dispatch('getLeaderboard')
            window.scrollTo(0, 1)
        })
        this.playIntro()
        this.$store.commit('handleFreeze', { val: true, time: 2500 })
        this.$store.commit('checkIOS')
    },
    watch: {
        // gsap watcher
        animate(val) {
            if (val === 'wrong') {
                this.$nextTick(() => {
                    this.playWrong()
                })
            }
            if (val === 'showModal') {
                this.$nextTick(() => {
                    this.showModal()
                })
            }
            if (val === 'hideModal') {
                this.$nextTick(() => {
                    this.hideModal()
                })
            }
            if (val === 'endModal') {
                this.$nextTick(() => {
                    this.hideEndModal()
                })
            }
            if (val === 'video') {
                this.playVideo()
            }
            if (val === 'fadeVideo') {
                this.fadeVideo()
            }
            setTimeout(() => this.$store.commit('handleAnimate', ''), 1000)
        },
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
                    this.$store.commit('handleShowTally', false)
                })
            }
        },
        
        watched(val) {
            if (val === true) {
                this.$nextTick(() => {
                    this.playQuestion()
                    this.view !== 'golf' && this.$store.commit('handleShowTally', true)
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
        },
        caddy(val) {
            if (val === true) {
                this.$nextTick(() => {
                    this.playCaddy()
                })
            }
        }
    },
    methods: {
        reload() {
            location.reload()
        },
        handleDev(event) {
            event.shiftKey && this.$store.commit('handleDev')
        },
        handleLeader() {
            this.$store.commit('handleLeader')
        },
    },
}
</script>

<style lang='sass' scoped>
.main-screen
    @include flex-center-absolute
    @include x-font
    display: grid
    grid-template-rows: 0.5fr 5fr 0.25fr
    height: 100vh
    color: $cb-black
    overflow: hidden
    user-select: none
    -webkit-text-size-adjust: 100%
    header, section, footer
        @include flex-center-fill
        width: 100dvw
    header
        background: linear-gradient(90deg, $cb-tertiary, $cb-light, $cb-tertiary)
        position: relative
        min-height: 110px
        z-index: 1000
        h1
            color: white
            font-size: 86%
            padding-top: 5px
            text-transform: uppercase
            font-style: italic
        .logos
            @include flex-center
            max-width: 450px
            height: 80%
            cursor: pointer
            img
                max-height: 100%
        .tally
            @include flex-center-absolute
            flex-flow: column
            right: 2dvw
            width: auto
            height: 72%
            aspect-ratio: 1 / 1
            padding: 0.5rem
            color: $cb-white
            line-height: 1
            outline: 2px solid transparentize($cb-white, 0.25)
            background: transparentize(black, 0.86)
            .title
                font-size: 1.15rem
                text-transform: uppercase
                letter-spacing: 1px
                width: 100%
                padding-bottom: 0.15rem
                border-bottom: 1px solid
            .number
                @include flex-center-fill
                padding-top: 0.65rem
    section
        container-type: inline-size
        padding-top: 1rem
        z-index: 12
    footer
        background: transparent
        z-index: 100
        justify-content: flex-start
        img
            max-height: 60px
            margin-bottom: 5px
    &.golf
            @include flex-center-absolute
            display: grid
            grid-template-rows: 0fr 4fr 2fr
            overflow: hidden
            font-size: 150%
            height: 100vh
            background-image: url(~static/bonus/golf-bg-1.jpg)
            background-size: cover
            header, section, footer
                @include flex-center
                position: relative
                width: 100vw
                height: 100%
//

@media (max-width: 980px)
.main-screen
        header
            align-items: center
        section
            width: 96dvw
            margin: auto
@media only screen and (max-height: 650px) and (min-width: 1000px)
    .main-screen
        section
            align-items: flex-start

// @media only screen and (min-device-width: 768px) and (max-device-width: 1024px) and (orientation: portrait)
//     .main-screen
//         header
//             align-items: center
//             justify-content: center

@media only screen and (min-device-width: 320px) and (max-device-width: 767px) and (orientation: portrait)
    .main-screen
        grid-template-rows: 0.5fr 5fr 0fr
        header
            min-height: 140px
            justify-content: flex-start
            padding-left: 6dvw
            .logos
                max-height: 76%
            .tally
                margin-right: 4dvw
        footer
            justify-content: center
            img
                max-height: 70px


</style>
