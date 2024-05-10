<template lang='pug'>
.outro-module#outro
    header.mb-12
        h2 {{data.header}}
        h1 10G Spin
    section.mb-12
        header.mb-6
            h3.text-4xl(v-if="win" v-html="data.win.title")
            h3.text-4xl(v-else-if="mid") {{data.middle.title}} {{entry.score}} out of 10
            h3.text-4xl(v-else) {{data.lose.title}} {{entry.score}} out of 10
        section
            p(v-if="win" v-html="data.win.copy")
            p(v-else-if="mid" v-html="data.middle.copy")
            p(v-else v-html="data.lose.copy")
    footer
        button.primary(id="endButton" @click='handleView') {{data.win.button}}
</template>


<script>
import { mapState, mapGetters } from 'vuex'
export default {
    mounted() {
        this.$store.commit('handleAnimate', 'endButton')
    },
    computed: { ...mapGetters({ data: 'outroData' }), ...mapState(['view', 'win', 'entry', 'mid']) },
    methods: {
        handleView() {
            this.$store.commit('handleView')
        },
    },
}
</script>

<style lang='sass' scoped>
.outro-module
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
            font-size: 7rem
            margin-bottom: -1rem
        h2
            font-size: 1.5rem
            font-weight: 400
            margin-bottom: -1rem
    section
        p
            font-size: 1.35rem
            font-weight: 300
        ul
            list-style: disc
            font-size: 1.35rem
            line-height: 1.5rem
            margin-bottom: 1rem
            margin-left: 1rem
        h3
          font-size: 3.2rem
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
            opacity: 0
            &:hover
              background: white
              color: $spin-primary
@media (max-height: 700px) and (orientation: landscape)
    .outro-module
        scale: 0.9
        margin-left: -15%
        header
            width: 115%
        section
            width: 115%
            p
                max-width: 90%
            ul
                max-width: 100%        
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .outro-module
        scale: 1
        margin-right: -5%
        justify-content: flex-start
        padding: 2rem 0.5rem 0 1rem
        header
            h1
                font-size: 6rem
        section
            h3
                line-height: 1.15
            p
                max-width: 96%      
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .outro-module
        scale: 1
        margin-left: -5%
        header
            width: 100%
        section
            width: 100%
            p
                max-width: 90%
            ul
                max-width: 100%   
</style>
