<template lang="pug">
.main-screen(:class='[view, {freeze}]')
    include ../assets/pug/index
    header
    section
        Intro(v-if='view === "intro"')
        Form(v-if='view === "form"')
        //- ModulesVideo(v-if='view === "feature-video"')
        HowTo(v-if='view === "howto"')
        Golf(v-if='gamePart !== "action" && view === "golf"')
        Outro(v-if='view === "outro"')
    footer
        ModulesAim(v-if='gamePart === "action" && view === "golf" && !golfVideo')
    ModulesGolfVideo(v-if='gamePart === "action" && view === "golf" && golfVideo')
    ModulesGolfGame(v-if='gamePart === "action" && view === "golf" && !golfVideo')
    ModulesBackground
    ModulesAudio
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '../assets/gsap'

export default {
    mixins: [animations],
    computed: { ...mapGetters({}), ...mapState(['view', 'current', 'animate', 'response', 'gamePart', 'freeze', 'showLeaderboard', 'golfVideo']) },
    mounted() {
        this.handleMobile(800)
        this.$store.commit('checkIOS')
    },
    methods: {
        handleMobile(val) {
            // watch media query
            const mq = window.matchMedia(`(max-width: ${val}px)`)
            const mqMatch = (e) => this.$store.commit('handleMobile', e.matches)
            mqMatch(mq)
            mq.addEventListener('change', mqMatch)
        }
    },
    watch: {
        animate(val) {
            if (val === 'intro') {
                this.playIntro()
            }
            if (val === 'logo') {
                this.playLogo()
            }
            if (val === 'cad-e') {
                this.$nextTick(() => {
                    this.playCadE()
                })
            }
            if (val === 'hideCadE') {
                this.$nextTick(() => {
                    this.hideCadE()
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
            if (val === 'form') {
                this.playForm()
            }

            // x_x
            if (val === 'golfVideo') {
                this.playGolfVideo()
            }
            //

            if (val === 'bgIn') {
                this.playBgIn()
            }
            if (val === 'bgOut') {
                setTimeout(() => {
                    this.playBgOut()
                    this.$store.commit('handleNext') // <-- smells
                }, 500)
            }
            if (val === 'transitionCoverIn') {
                this.transitionCoverIn()
            }
            if (val === 'transitionCoverOut') {
                this.transitionCoverOut()
            }
            if (val === 'video') {
                this.playVideo()
            }
            if (val === 'fadeVideo') {
                this.fadeVideo()
            }
            if (val === 'outro') {
                setTimeout(() => {
                    this.playBgOut()
                }, 2000)
                // setTimeout(() => {
                // 	this.$store.commit('handleNext') // <-- smells
                // }, 2000)
            }
            if (val === 'playBgOut') {
                this.playBgOut()
            }
            if (val === 'summary') {
                setTimeout(() => {
                    this.playSummary()
                }, 2000)
                setTimeout(() => {
                    this.$store.commit('handleFreeze', { val: true, time: 1400 })
                }, 2100)
            }
            if (val === 'fixLeader') {
                this.$nextTick(() => {
                    this.fixLeaderboard()
                })
            }
            // reset animate state
            setTimeout(() => this.$store.commit('setAnimate', ''), 1000)
        },
        response(val) {
            val === true && this.playResponse()
        },
    },
}
</script>

<style lang="sass" scoped>
.main-screen
    @include flex-center-absolute
    display: grid
    grid-template-rows: 0fr 4fr 2fr
    overflow: hidden
    font-size: 150%
    height: 100vh
    background-image: url(~static/cb_radial_gradient.svg)
    background-size: cover
    header, section, footer
        @include flex-center
        position: relative
        width: 100vw
        height: 100%
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .main-screen
       section
            margin-top: -5vh
</style>
