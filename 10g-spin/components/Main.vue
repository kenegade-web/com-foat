<template lang='pug'>
.main-screen
    section.left
        ModulesIntro(v-if='view === "intro"')
        ModulesQuestion(v-if='view === "game"')
    section.right
        ModulesCenter(v-if='view !== ""')
        ModulesWheel(v-if='view === "intro" || view==="game"')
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
        view(val) {
            if (val === 'game') {
                this.$nextTick(() => {
                    setTimeout(() => {
                        this.$store.commit('handleTimer')
                    }, 500);
                })
            }
        },
        animate(val) {
            if (val === 'spin') {
                this.$nextTick(() => {
                    this.spinWheel()
                })
            }
            if (val === 'introTrans') {
                this.$nextTick(() => {
                    this.introTrans()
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
    background: url(/img/10g_grad_Apr04.jpg)
    background-size: cover
    overflow: hidden
    color: $spin-black
    section
        @include flex-center-absolute
        &.right
            width: 60%
            left: 40%
        &.left
            width: 40%
            left: 0
            background-color: $spin-match
    header
        min-height: 50px
        z-index: 10
        .logo
            width: 100%
            max-width: 300px
            padding-bottom: 15px
    section
        z-index: 12
    footer
        min-height: 50px
        z-index: 10
</style>
