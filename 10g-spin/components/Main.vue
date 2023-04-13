<template lang='pug'>
.main-screen
    section.left(id="left-side" :class="[view === 'game' ? 'no-bg':'game']")
        ModulesIntro(v-if='view === "intro"')
        ModulesOutro(v-if='view === "outro"')
        ModulesQuestion(v-if='view === "game"')
    section.right(id="right-side")
        ModulesCenter
        ModulesWheel
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '../assets/gsap'

export default {
    mixins: [animations],
    computed: { ...mapGetters({}), ...mapState(['view', 'question', 'animate']) },
    mounted() {
        this.$store.commit('setQuestions')
        this.spinWheel()
    },
    watch: {
        // view(val) {
        //     if (val === 'game') {
        //         this.$nextTick(() => {
        //             setTimeout(() => {
        //                 this.$store.commit('handleTimer')
        //             }, 500);
        //         })
        //     }
        // },
        animate(val) {
            if (val === 'questionTrans') {
                this.$nextTick(() => {
                    this.questionTransOut()
                })
            }
            if (val === 'introTrans') {
                this.$nextTick(() => {
                    this.introTrans()
                })
            }
            if (val === 'endButton') {
                this.$nextTick(() => {
                    this.endButtonFade()
                })
            }
            if (val === 'restart') {
                this.$nextTick(() => {
                    this.newGame()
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
    background: url('~/static/img/10g_grad_Apr04.jpg')
    background-size: cover
    overflow: hidden
    color: $spin-black
    section
        @include flex-center-absolute
        &.right
            width: 60%
            left: 40%
        &.left
            width: 50%
            left: 0
            // background-color: $spin-match
            background: linear-gradient(45deg, #160062, #160266)
            overflow: visible
            &.no-bg
              background: none !important
    header
        min-height: 50px
        z-index: 10
        .logo
            width: 100%
            max-width: 300px
            padding-bottom: 15px
    footer
        min-height: 50px

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .main-screen
        height: 100.25%
        width: 100.25%
        flex-flow: row
        section
            &.right
                width: 100%
                height: 50%
                left: -5%
                top: 0
                .wheel-module
                    #wedge
                        rotate: -90deg
            &.left
                width: 100%
                height: 60%
                left: auto
                bottom: 0
        .intro-module
            margin-right: -5%
@media (max-height: 700px) and (orientation: landscape)
    .main-screen
            height: 100.25%
            section
                &.right
                    width: 50%
                    left: 50%
                &.left
                    width: 60%
                    left: 0
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .main-screen
        height: 100.25%
        section
            &.right
                width: 50%
                left: 50%
            &.left
                width: 60%
                left: 0

</style>
