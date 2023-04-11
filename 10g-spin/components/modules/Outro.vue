<template lang='pug'>
.intro-module#intro
    header
        h2 {{data.header}}
        h1 10G Spin
    section
        header
        section
            p(v-if="win" v-html="data.win.copy")
            p(v-else v-html="data.lose.copy")
    footer
        button.primary(@click='handleView' v-if='win') {{data.win.button}}
        button.primary(@click='handleView' v-else) {{data.lose.button}}
</template>


<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({  data: 'outroData' }), ...mapState(['view', 'win', 'entry']) },
    methods: {
        handleView() {
            this.$store.commit('handleRestart')
        },
    },
}
</script>

<style lang='sass' scoped>
.intro-module
    @include flex-center-fill
    max-width: 90%
    margin-right: -20%
    flex-flow: column
    color: white
    z-index: 5
    header, section, footer
        display: flex
        flex-flow: column
        justify-content: flex-start
        text-align: left
        width: 100%
    header
        h1
            @mixin x-font-bold
            font-size: 8rem
            margin-bottom: -1rem
        h2
            font-size: 2rem
            font-weight: 400
            margin-bottom: -1rem
    section
        p
            font-size: 1.35rem
        ul
            list-style: disc
            font-size: 1.35rem
            line-height: 1.5rem
            margin-bottom: 1rem
            margin-left: 1rem
    footer
        button
            margin-top: 2.5rem
            border: 5px solid
            width: 40%
            padding: 1rem 1rem 0.6rem 1rem
            border-radius: 17px
            font-size: 1.5rem
            font-weight: 400
            text-transform: uppercase
            &:hover
              background: white
              color: $spin-primary

</style>
