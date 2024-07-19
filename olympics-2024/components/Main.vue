<template lang="pug">
.main-screen(:class='[view, {freeze}]')
    include ../assets/pug/index
    header
        ModulesTop
    section
        Leaderboard(v-if='view === ("intro") && showLeaderboard')
        Leaderboard(v-if='view === ("form") && showLeaderboard')
        Form(v-if='view === "form" && !showLeaderboard')
        Intro(v-if='view === "intro" && !showLeaderboard')
        PartOne(v-if='view === "partone"')
        Soccer(v-if='view === "soccer"')
        Archery(v-if='view === "archery"')
        HowTo(v-if='view === "howto"')
        Outro(v-if='view === "outro"')
    footer
        ModulesAim(v-if='view === "soccer"')
    ModulesBackground
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '../assets/gsap'

export default {
    mixins: [animations],
    computed: { ...mapGetters({}), ...mapState(['view', 'current', 'animate', 'response', 'freeze', 'showLeaderboard']) },
    mounted() {
        // this.setBoard() // temp
        this.$store.commit('setQuestions')
    },
    watch: {
        animate(val) {
            if (val === 'reset') {
                this.$nextTick(() => {
                    setTimeout(() => {
                        this.$store.commit('setBoard')
                        this.setBoard()
                    }, 1000)
                })
            }
            if (val === 'logo') {
                this.playLogo()
            }
            if (val === 'video') {
                this.playVideo()
            }
            if (val === 'title') {
                this.playTitle()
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
            if (val === 'halftime') {
                setTimeout(() => {
                    this.playHalftime()
                }, 1000)
                setTimeout(() => {
                    this.$store.commit('handleHalftime') // <-- smells
                    this.$store.commit('setRoundScore', 'reset')
                }, 2000)
            }
            if (val === 'fixLeader') {
                this.$nextTick(() => {
                    this.fixLeaderboard()
                })
            }
            // reset animate state
            setTimeout(() => this.$store.commit('setAnimate', ''), 1000)
        },
        view(val) {
            this.$nextTick(() => {
                if (val === 'parttwo') {
                    this.$store.commit('resetThrows')
                    this.setBoard()
                }
                if (val === 'howto') {
                    this.playTitle()
                }
                this.playView()
            })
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
    background: $cb9-dark
    header, section, footer
        @include flex-center
        position: relative
        width: 100vw
        height: 100%
</style>
