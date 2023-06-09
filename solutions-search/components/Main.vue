<template lang='pug'>
.main-screen(:class='view')
    section
        ModulesIntro(v-if='intro')
        ModulesGame(v-if='view === "game"')
    footer
        ModulesDock(v-if='dock')
        .logo
            img(v-if='intro' src='img/cb-logo.png')
    ModulesBackground
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '../assets/gsap'

export default {
    middleware: ['password-protect'],
    mixins: [animations],
    computed: { ...mapGetters({}), ...mapState(['view', 'intro', 'animate', 'dock']) },
    mounted() { },
    watch: {
        // gsap watcher
        view(val) {
            if (val) {
                this.$nextTick(() => {
                    console.log(val)
                })
            }
        },
        animate(val) {
            if (val === 'dock') {
                this.$nextTick(() => {
                    this.playIntro()
                })
            }
            if (val === 'modal') {
                this.$nextTick(() => {
                    this.playModal()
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
    flex-flow: column
    color: $cb-black
    // background: $cb-primary
    overflow: hidden
    header, section, footer
        @include flex-center-fill
    section
        height: 94%
    footer
        bottom: 0
        height: auto
        .logo
            @include flex-center-absolute
            @include gradient
            bottom: 0
            width: 100%
            height: 100px
            z-index: 1
            img
                max-height: 68px

// @media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)


</style>
