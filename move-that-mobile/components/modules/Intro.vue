<template lang='pug'>
.intro-module
    .intro(v-if='!howto')
        header
        section
            p(v-html='data.copy')
        footer
            button.primary(@click='handleView') {{data.button}}
    .howto(v-else)
        header
        section
            p(v-for='option in data.howto.copy') {{option}}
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
    header, section, footer
        @include flex-center
    .intro
        display: grid
        grid-template-rows: 0.5fr 2fr 1.5fr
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
        section
            padding: 0.25rem 0.5rem
            max-width: 80%
            margin: 0 10%
        footer
            button
                align-self: flex-end
                margin-bottom: 5%
    .howto
        width: 100%
        display: grid
        grid-template-rows: 0fr 4fr 1fr
        section
            @include flex-center-fill
            p
                width: 100%
                height: 100%
</style>