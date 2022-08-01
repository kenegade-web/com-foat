<template lang='pug'>
main.main-screen
    header
        p works!
    section
        p {{ data.msg }}
    footer
        p.gsap gsap works!
</template>

<script>
import { animations } from '@/assets/gsap'
import { mapState, mapGetters } from 'vuex'
export default {
    mixins: [animations],
    mounted() {
        this.$store.commit('showGsap')
    },
    computed: { ...mapGetters({}), ...mapState(['data', 'gsap']) },
    watch: {
        gsap(gsap) {
            if (gsap) {
                this.showGsap()
            }

        },
    },
    methods: {},
}
</script>

<style lang='sass' scoped>
.main-screen
    @include full
    @include flex-center
    @include x-font-bold
    display: grid
    grid-template-rows: 1fr 2fr 1fr
    overflow: hidden
    header, section, footer
        @include flex-center
        width: 100vw
        height: 100%
        border-bottom: 1px solid
    .gsap
        opacity: 0
</style>