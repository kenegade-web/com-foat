<template lang='pug'>
.modal-module 
    header
    section
        p(v-html='data.copy')
    footer
        button.primary(@click='handleView' v-html='data.button')
        
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters(['introData', 'howtoData']), ...mapState(['view']),
        data() {
            return this.view === 'intro'
                ? this.introData
                : this.howtoData
        }
    },
    methods: {
        handleView() {
            this.$store.commit('handleView')
        }
    }

}
</script>

<style lang='sass' scoped>
.modal-module
    display: grid
    grid-template-rows: 0.25fr 2fr 1fr
    background: white
    border: 4px solid $mm-primary
    border-radius: 22px
    max-width: 68%
    @media (max-width: 980px)
        max-width: 94%
    header, section, footer
        @include flex-center
    header
        min-height: 50px
    section
        p
            font-size: 1.5rem
            line-height: 1.25
            text-align: left
            max-width: 84%
    footer
        min-height: 125px

</style>