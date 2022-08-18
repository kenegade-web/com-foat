<template lang='pug'>
main.main-screen(:class='view')
    include ../../assets/pug/index
    header
        ModulesHud
    section
        ModulesModal(v-if='view !== "game"')
        ModulesGame(v-else)
    footer
        ModulesQuestion
    ModulesAudioModule
    ModulesBackground
</template>

<script>
import { animations } from '@/assets/gsap'
import { mapState, mapGetters } from 'vuex'
export default {
    mixins: [animations],
    mounted() { this.playFade(), this.$store.commit('setQuestions') },
    computed: { ...mapGetters(['questionData']), ...mapState(['data', 'view', 'play', 'freeze', 'round', 'counter', 'active', 'restart']) },
    watch: {
        view(val) {
            this.playView()
            if (val === 'game') {
                this.$store.commit('handleFreeze', { val: true, time: 3000 })
                this.$nextTick(() => {
                    this.setQuestion()
                    this.setPhones()
                    this.playPhones()
                    this.handleAudio('play', 'fly_in')
                    this.round === 1 && !this.restart
                        ? setTimeout(() => this.$store.dispatch('startCounter'), 3000)
                        : setTimeout(() => this.$store.commit('setPause', false), 3000)
                })
            }
            if (this.view === 'intro' || this.view === 'howto') {
                this.$store.commit('handleFreeze', { val: true, time: 1000 })

            }
        },
        counter(val) {
            if (val === 0 && !this.active && this.view === 'game') {
                setTimeout(() => {
                    this.addClasses()
                    this.playIcons()
                    this.removePhones()
                    this.$store.commit('timesUp')
                    this.$store.commit('setResponse', true)
                }, 1000)
                // gtm 
                this.$store.commit('GA_DATASET', {
                    category: 'Round ' + this.round,
                    question: this.questionData.text,
                    choice: 'time out',
                    value: 0,
                    textvalue: 'time out'
                }),
                    this.$nextTick(() => {
                        this.$store.dispatch('pushData')
                    })
            }
            if (val < 1) {
                this.$store.commit('setFreeze', true)
            }

        },
        play(val) {
            if (val === 'reset') {
                this.$store.commit('handleFreeze', { val: true, time: 3000 })
                this.resetPhones()
                this.clearClasses()
                setTimeout(() => {
                    this.handleAudio('play', 'fly_in')
                }, 1000)
            }
            if (val === 'remove') {
                this.removePhones()
                this.$store.commit('setResponse', true)
            }
            if (val === 'icons') {
                this.playIcons()
            }
            if (val === 'next') {
                this.$nextTick(() => {
                    if (this.view === 'game') {
                        this.nextPhones()
                        this.clearClasses()
                        setTimeout(() => this.$store.commit('setPause', false), 3000)
                    }
                    this.$store.commit('handleFreeze', { val: true, time: 3000 })
                    setTimeout(() => this.$store.state.complete !== 9 ? this.handleAudio('play', 'fly_in') : null, 1000)
                })
            }
            this.$store.commit('setPlay', '')

        }
    },
    methods: {
        handleAudio(mode, id) {
            // console.log('mode:' + mode + '; id: ' + id)
            this.$store.dispatch('audio/handleAudio', {
                mode: mode,
                audioId: id,
            })
        },
    },
}
</script>

<style lang='sass' scoped>
.main-screen
    @include full-center
    @include x-font
    display: grid
    grid-template-rows: 1fr 2fr 1fr
    overflow: hidden
    header, section, footer
        @include flex-center
        z-index: 10
        width: 100vw
        height: 100%
    header
        z-index: 20

@media only screen and (max-height: 650px) and (min-width: 1000px)
    .main-screen
        &.game
            min-height: 600px
            grid-template-rows: auto 250px auto
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .main-screen
        grid-template-rows: 2fr 3fr 1fr
        &.game
            min-height: auto
            grid-template-rows: 1fr 3fr 1.25fr
        &.result
            grid-template-rows: 1fr 4fr 1fr
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .main-screen
        grid-template-rows: 1fr 3fr 2fr
        &.game
            min-height: auto
            grid-template-rows: 2.5fr 4fr 2.5fr
        &.result
            grid-template-rows: 0.25fr 3fr 2.25fr
</style>
