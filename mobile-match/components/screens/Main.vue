<template lang='pug'>
main.main-screen
    include ../../assets/pug/index
    header
        ModulesHud
    section
        ModulesModal(v-if='view !== "game"')
        ModulesGame(v-else)
    footer
        ModulesQuestion
    ModulesBackground
</template>

<script>
import { animations } from '@/assets/gsap'
import { mapState, mapGetters } from 'vuex'
export default {
    mixins: [animations],
    mounted() { this.playFade(), this.$store.commit('setQuestions') },
    computed: { ...mapGetters({}), ...mapState(['data', 'view', 'play', 'freeze', 'round', 'restart']) },
    watch: {
        view(val) {
            this.playView()
            if (val === 'game') {
                this.$store.commit('handleFreeze', { val: true, time: 3000 })
                this.$nextTick(() => {
                    this.setPhones()
                    this.setQuestion()
                    this.playPhones()
                    this.round === 1 && !this.restart
                        ? setTimeout(() => this.$store.dispatch('startCounter'), 3000)
                        : setTimeout(() => this.$store.commit('setPause', false), 3000)
                })
            }
        },
        play(val) {
            if (val === 'reset') {
                this.$store.commit('handleFreeze', { val: true, time: 3000 })
                this.resetPhones()
                this.clearClasses()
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
                    this.nextPhones()
                    this.clearClasses()
                    setTimeout(() => this.$store.commit('setPause', false), 3000)
                    this.$store.commit('handleFreeze', { val: true, time: 3000 })
                })
            }
            this.$store.commit('setPlay', '')

        },
    },
    methods: {},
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
</style>
