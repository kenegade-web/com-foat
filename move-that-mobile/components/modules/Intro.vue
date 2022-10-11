<template lang='pug'>
.intro-module
    #intro.intro.max-w-7xl(v-if='!howto')
        header
            h1.mt-8 Xfinity Mobile Presents
        section
            img#mtm.mtm(src="img/mtm_logo.svg")
        footer
            button.primary(@click='handleView') {{data.button}}
    .howto.max-w-7xl(v-else)
        header
            img.mtm(src="img/mtm_logo_h.svg")
        section.flex
            img.board(src="img/gameboard.jpg", class="border-2 rounded-3xl w-1/2")
            div
                p How to Play
                p(v-html='data.copy')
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
    align-items: flex-start
    header, section, footer
        @include flex-center
        max-height: none
    .intro
        display: flex
        flex-direction: column
        background: transparentize($mtm-white, 0.025)
        width: 100%
        height: 100%
        // max-width: 84%
        max-height: 95%
        border: 8px solid $mtm-primary
        border-left: 16px solid $mtm-primary
        border-right: 16px solid $mtm-primary
        border-radius: 80px
        z-index: 99
        section
            padding: 0.5rem
            max-width: 80%
            margin: 0 10%
            img.mtm
                max-width: 82%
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
        // max-width: 84%
        border: 8px solid $mtm-primary
        border-left: 16px solid $mtm-primary
        border-right: 16px solid $mtm-primary
        border-radius: 80px
        z-index: 99
        header
            // max-height: 150px
            img.mtm
                max-width: 46%
                // margin-top: 20px
        section
            padding: 0.5rem
            max-width: 80%
            margin: 0 auto
            min-height: 420px
            img.board
              border: 14px double #ffffff
              box-shadow: 0 0 10px #b0b0b0
              max-width: 32%
              margin-right: 4%
            div
                margin-left: 4%
                p
                    font-size: 1.7rem
                    font-weight: 400
                    line-height: 1.1
                    &:first-child
                        font-weight: bold
                        text-transform: uppercase
                        background: lighten($mtm-gray, 10%)
                        padding: 1rem 0 0.6rem 0
                        line-height: 1.25
                        margin-bottom: 2.2rem
        footer
            button
                align-self: flex-end
                margin-bottom: 4%
</style>
