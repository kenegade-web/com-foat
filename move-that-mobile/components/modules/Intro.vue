<template lang='pug'>
.intro-module
    .intro(v-if='!howto')
        header
        section
            p intro works
        footer
            button.primary(@click='handleView') next
    .howto(v-else)
        header
        section
            p howto one
            p howto two
            p howto three
        footer
            button.primary(@click='handleView') next
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState(['view', 'howto']) },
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