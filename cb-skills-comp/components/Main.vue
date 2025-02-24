<template lang="pug">
.main-screen(:class='[view, {freeze}]')
    include ../assets/pug/index
    header
        ModulesTop(v-if='gamePart === "action" && (view === "golf")')
    section
        Intro(v-if='view === "intro"')
        Form(v-if='view === "form"')
        ModulesVideo(v-if='view === "feature-video"')
        Golf(v-if='view === "golf"')
        HowTo(v-if='view === "howto"')
        Outro(v-if='view === "outro"')
    footer
        ModulesAim(v-if='gamePart === "action" && (view === "golf")')
    ModulesBackground
    //- ModulesAudio
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '../assets/gsap'

export default {
    mixins: [animations],
    computed: { ...mapGetters({}), ...mapState(['view', 'current', 'animate', 'response', 'gamePart', 'freeze', 'showLeaderboard']) },
    watch: {
        animate(val) {
            if (val === 'intro') {
                this.playIntro()
            }
            if (val === 'logo') {
                this.playLogo()
            }
            if (val === 'cad-e') {
                this.$nextTick(()=>{
                    this.playCadE()
                })
            }
            if (val === 'hideCadE') {
                this.$nextTick(()=>{
                    this.hideCadE()
                })
            }
            if (val === 'video') {
                this.playVideo()
            }
            if (val === 'form') {
                this.playForm()
            }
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
            if (val === 'fadeVideo') {
                this.fadeVideo()
            }
            if (val === 'outro') {
                setTimeout(() => {
                    this.playBgOut()
                }, 1000)
                setTimeout(() => {
                    this.$store.commit('handleNext') // <-- smells
                }, 2000)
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
    font-weight: 600
    height: 100vh
    background: $cb-dark
    header, section, footer
        @include flex-center
        position: relative
        width: 100vw
        height: 100%
</style>
