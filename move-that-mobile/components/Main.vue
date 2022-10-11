<template lang='pug'>
.main-screen
    header
        .logo(v-if="view !== 'intro' && view !== 'outro'")
            svg
                use(href='#logo')
    section
        ModulesIntro(v-if='view === "intro"')
        ModulesGame(v-if='view === "game"')
        ModulesOutro(v-if='view === "outro"')
    footer
    ModulesBackground
    //- ModulesAudio
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '../assets/gsap'

export default {
    middleware: ['password-protect'],
    mixins: [animations],
    computed: { ...mapGetters({}), ...mapState(['view', 'animate']) },
    mounted() {
        this.$store.commit('setQuestions')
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
    grid-template-rows: 1fr 6fr 0fr
    overflow: hidden
    color: $mtm-black
    header, section, footer
        @include flex-center-fill
        width: 100vw
        z-index: 10
        // & > div
        //     max-width: 1280px
    header
        min-height: 50px
        .logo
            width: 100%
            max-width: 500px
            height: 135px
            padding-bottom: 5px
    section
        padding: 10px 0
    footer
        min-height: 50px
</style>
