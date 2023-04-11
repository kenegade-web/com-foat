<template lang='pug'>
.main-screen
    section
        ModulesCenter(v-if='view !== ""')
        ModulesIntro(v-if='view === "intro"')
        ModulesQuestion(v-if='view === "game"')
        ModulesOutro(v-if='view === "outro"')
        ModulesWheel(v-if='view !== ""')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '../assets/gsap'

export default {
    mixins: [animations],
    computed: { ...mapGetters({}), ...mapState(['view', 'question', 'animate']) },
    mounted() {
        this.$store.commit('setQuestions')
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
    header, section, footer
        @include flex-center-fill
        width: 100vw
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
