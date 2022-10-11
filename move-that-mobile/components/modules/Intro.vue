<template lang='pug'>
.intro-module
    .intro(v-if='!howto')
        header
            h1.mt-8 Xfinity Mobile Presents
        section
            img(src="/img/mtm_logo.svg", class="w-5/6 mb-14")
        footer
            button.primary(@click='handleView') {{data.button}}
    .howto(v-else)
        header
            img(src="/img/mtm_logo_h.svg", class="w-2/3 max-w-3xl")
        section.flex
            //- p(v-for='option in data.howto.copy') {{option}}
            img.board(src="/img/gameboard.jpg", class="border-2 my-14 rounded-3xl w-1/2 mr-16")
            div
              p.underline.mb-2 How to Play
              p.font-normal.text-3xl(v-html='data.copy')
        footer
            button.primary(@click='handleView') {{data.howto.button}}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ data: 'introData' }), ...mapState(['view', 'howto']) },
    methods: {
        handleView() {
            this.$store.commit('handleView')
        },
    },
}
</script>

<style lang='sass' scoped>
.intro-module
    @include flex-center-fill
    height: initial
    header, section, footer
        @include flex-center

    .intro
        display: flex
        flex-direction: column
        background: transparentize($mtm-white, 0.025)
        width: 100%
        height: 100%
        max-width: 84%
        border: 8px solid $mtm-primary
        border-left: 16px solid $mtm-primary
        border-right: 16px solid $mtm-primary
        border-radius: 80px
        z-index: 99
        section
            padding: 0.25rem 0.5rem
            max-width: 80%
            margin: 0 10%
        footer
            button
                align-self: flex-end
                margin-bottom: 5%
    .howto
        display: flex
        flex-direction: column
        background: transparentize($mtm-white, 0.025)
        width: 100%
        max-height: 98%
        max-width: 84%
        border: 8px solid $mtm-primary
        border-left: 16px solid $mtm-primary
        border-right: 16px solid $mtm-primary
        border-radius: 80px
        z-index: 99
        section
            padding: 0.25rem 0.5rem
            max-width: 80%
            margin: 0 10%
            img.board
              border: 14px double #ffffff
              box-shadow: 0 0 10px #b0b0b0
              max-width: 475px
        footer
            button
                align-self: flex-end
                margin-bottom: 5%
</style>
