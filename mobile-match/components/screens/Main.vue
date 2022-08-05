<template lang='pug'>
main.main-screen
    include ../../assets/pug/index
    header
        ModulesHud
    section
        ModulesStage
    footer
        ModulesQuestion
    ModulesBackground
</template>

<script>
import { animations } from '@/assets/gsap'
import { mapState, mapGetters } from 'vuex'
export default {
    mixins: [animations],
    mounted() { this.playFade() },
    computed: { ...mapGetters({}), ...mapState(['data', 'view']) },
    watch: {
        view(val) {
            this.playView()
            if (val === 'game') {
                this.$nextTick(() => {
                    this.setPhones()
                    this.setQuestion()
                    this.playPhones()
                    setTimeout(() => this.$store.dispatch('startCounter'), 3000)
                })
            }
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