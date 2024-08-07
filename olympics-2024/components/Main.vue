<template lang="pug">
.main-screen(:class='[view, {freeze}]')
    include ../assets/pug/index
    header
        ModulesTop(v-if='gamePart === "action" && (view === "soccer" || view === "archery" || view === "basketball")')
    section
        Leaderboard(v-if='view === ("intro") && showLeaderboard')
        Leaderboard(v-if='view === ("form") && showLeaderboard')
        Form(v-if='view === "form" && !showLeaderboard')
        Intro(v-if='view === "intro" && !showLeaderboard')
        ModulesVideo(v-if='view === "feature-video"')
        Soccer(v-if='view === "soccer"')
        Archery(v-if='view === "archery"')
        Basketball(v-if='view === "basketball"')
        HowTo(v-if='view === "howto"')
        Outro(v-if='view === "outro"')
    footer
        ModulesAim(v-if='gamePart === "action" && (view === "soccer" || view === "archery"|| view === "basketball")')
    ModulesBackground
    ModulesAudio
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '../assets/gsap'

export default {
    mixins: [animations],
    computed: { ...mapGetters({}), ...mapState(['view', 'current', 'animate', 'response', 'gamePart', 'freeze', 'showLeaderboard']) },
    mounted() {
        // this.$store.commit('handleDevBasketball') // <!--
        this.$store.commit('setQuestions')
    },
    watch: {
        animate(val) {
            // if (val === 'reset') {
            //     this.$nextTick(() => {
            //         setTimeout(() => {
            //             this.$store.commit('setBoard')
            //             this.setBoard()
            //         }, 1000)
            //     })
            // }
            if (val === 'logo') {
                this.playLogo()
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
            if (val === 'question') {
                this.transitionQuestion()
            }
            if (val === 'fadeQuestion') {
                this.fadeQuestion()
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
