<template lang='pug'>

.outro-module.flex.flex-col.max-w-7xl
    header.flex.flex-col.mb-12
        img.mtm(src="img/mtm_logo_h.svg")
    section
        .video
            iframe(width='100%' height='100%' src='https://www.youtube-nocookie.com/embed/kBar9b_0B0g' title='YouTube video player' frameborder='0' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture' allowfullscreen='')
        .copy
            p.title.text-6xl.mt-12(v-if='win' v-html='data.win.title')
            p.title.text-6xl.mt-12(v-else v-html='data.lose.title')
            p(v-if='win' v-html='data.win.copy')
            p(v-else v-html='data.lose.copy')
    footer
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
        @include flex-center-fill
    flex-direction: column
    background: transparentize($mtm-white, 0.025)
    width: 100%
    height: 100%
    max-height: 98%
    //max-width: 84%
    border: 8px solid $mtm-primary
    border-left: 16px solid $mtm-primary
    border-right: 16px solid $mtm-primary
    border-radius: 80px
    z-index: 99
    header
        width: 100%
        img.mtm
            max-width: 46%
        p
            font-weight: 400
            // font-size: 2.35rem
            text-transform: uppercase
            letter-spacing: -2px
            line-height: 1.15
            padding-top: 1rem
            color: $mtm-primary
    section
        .video
            width: 90%
            height: 100%
            margin-left: 5%
        .copy
            width: 90%
            height: 100%
            margin-right: 5%
        p
            flex-flow: column
            padding: 0.25rem 0.5rem
            max-width: 80%
            margin: 0 10%
            font-weight: 400
            font-size: 1.85rem
            line-height: 1.15
            &.title
                text-transform: uppercase
                font-weight: bold
                margin-bottom: 1rem
    footer
        button
            align-self: flex-end
            margin-bottom: 5%
</style>
