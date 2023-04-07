<template lang='pug'>
.main-screen
    header
    section
        ModulesIntro(v-if='view === "intro"')
    footer
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '../assets/gsap'

export default {
    mixins: [animations],
    computed: { ...mapGetters({}), ...mapState(['view']) },
    mounted() {
            this.$store.commit('setQuestions')
    },
    watch: {
        play(val) {
            if (val) { }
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
    display: grid
    grid-template-rows: .25fr 5fr 1fr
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
