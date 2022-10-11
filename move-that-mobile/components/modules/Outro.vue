<template lang='pug'>
.outro-module.flex.flex-col
    header.flex.flex-col.mb-12
        img.mtm.max-w-2xl(src="img/mtm_logo_h.svg")
        p.italic.text-6xl.mt-12(v-if='win' v-html='data.win.title')
        p.italic.text-6xl.mt-12(v-else v-html='data.lose.title')
    section
        p(v-if='win' v-html='data.win.copy')
        p(v-else v-html='data.lose.copy')
    footer.w-full.mt-11
        button.primary(v-if='win' @click='handleView') {{data.win.button}}
        button.primary(v-else @click='handleView') {{data.lose.button}}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ data: 'outroData' }), ...mapState(['view', 'win']) },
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
    header, section, footer
        @include flex-center
    display: flex
    //grid-template-rows: 1fr 2fr 1fr
    background: transparentize($mtm-white, 0.025)
    width: 100%
    height: 100%
    max-height: 98%
    max-width: 84%
    border: 8px solid $mtm-primary
    border-left: 16px solid $mtm-primary
    border-right: 16px solid $mtm-primary
    border-radius: 80px
    z-index: 99
    header
        p
            font-weight: 400
            // font-size: 2.35rem
            text-transform: uppercase
            letter-spacing: -2px
            line-height: 1.15
            padding-top: 1rem
            color: $mtm-primary
    section
        p
            flex-flow: column
            padding: 0.25rem 0.5rem
            max-width: 80%
            margin: 0 10%
            font-weight: 400
            font-size: 1.85rem
            line-height: 1.35
    footer
        button
            align-self: flex-end
            margin-bottom: 5%
</style>
