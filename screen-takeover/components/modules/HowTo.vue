<template lang="pug">
.howto-module
    .steps
        .card.card1
            object(type='image/svg+xml', data='/img/step1.svg')
        .card.card2
            object(type='image/svg+xml', data='/img/step2.svg')
        .card.card3
            object(type='image/svg+xml', data='/img/step3.svg')
</template>

<script>
import { animations } from '@/assets/js'
import { mapState, mapGetters } from 'vuex'
export default {
    mixins: [animations],
    mounted() {
        this.setHowTo()
    },
    computed: {
        ...mapGetters({}),
        ...mapState(['data', 'view']),
    },
    methods: {
        handleView(val) {
            this.$store.commit('handleView', val)
        },
    },
}
</script>

<style lang="sass" scoped>
.howto-module
    .steps
        width: 100%
        display: flex
        align-items: center
        justify-content: center
    .card
        width: 300px
        position: absolute
    .path
        fill: transparentize($st-black, 0.5)
        stroke: white
        stroke-width: 12px
    .glow
        filter: url(#blur)
</style>
