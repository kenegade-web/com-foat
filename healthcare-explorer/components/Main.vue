<template lang='pug'>
.main-screen(:class='view')
    section
        Intro(v-if='intro')
        Outro(v-if='outro')
        Game(v-if='view === "game"')
    footer
        ModulesDock(v-if="!outro && !intro")
        //- ModulesDock
        .logo
            img(v-if='intro || outro' src='img/cb-logo.png')
    ModulesBackground
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '../assets/gsap'

export default {
    mounted() {
        this.$store.dispatch('getCSRF')
    },
    middleware: ['password-protect'],
    mixins: [animations],
    computed: { ...mapGetters({}), ...mapState(['view', 'intro', 'outro', 'animate']) },
    mounted() {
        this.$store.commit('handleAnimate', 'logo')
    },
    watch: {
        // gsap watcher
        animate(val) {
            if (val === 'intro') {
                this.$nextTick(() => {
                    this.playIntro()
                   
                })
            }
            if (val === 'logo') {
                this.$nextTick(() => {
                    this.playLogo()
                })
            }
            if (val === 'logoOut') {
                this.$nextTick(() => {
                    this.playLogoOut()
                })
            }
            if (val === 'outro') {
                this.$nextTick(() => {
                    this.playOutro()
                })
            }
            if (val === 'modal') {
                this.$nextTick(() => {
                    this.playModal()
                })
            }
            if (val === 'examIn') {
                this.$nextTick(() => {
                    this.playExam()
                })
            }
            if (val === 'clinicIn') {
                this.$nextTick(() => {
                    this.playClinic()
                })
            }
            if (val === 'check') {
                this.$nextTick(() => {
                    this.playCheck()
                })
            }
            if (val === 'checkLight') {
                this.$nextTick(() => {
                    this.playCheckLight()
                })
            }
            if (val === 'officeOut') {
                this.$nextTick(() => {
                    this.playOffice()
                })
            }
            if (val === 'wall') {
                console.log('main')
                this.$nextTick(() => {
                    this.playWall()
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
    background-color: $cb-primary
    overflow: hidden
    user-select: none
    header, section, footer
        @include flex-center-fill
    section
        height: 94%
    footer
        bottom: 0
        height: auto
        z-index: 200
        .logo
            @include flex-center-absolute
            @include gradient
            bottom: 0
            width: 100%
            height: 100px
            z-index: 3
            img
                max-height: 68px
@media (max-height: 650px)
    .main-screen
      footer
        .logo
          height: 75px
          display: none
</style>
