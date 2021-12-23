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
import { mapState } from 'vuex'
export default {
    mixins: [animations],
    mounted() {
        this.setHowTo()
        this.playHowTo()
    },
    computed: { ...mapState(['view']) },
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
        box-shadow: 0 0 60px transparentize($st-black, 0.15)

    .path
        fill: transparentize($st-black, 0.5)
        stroke: white
        stroke-width: 12px
    .glow
        filter: url(#blur)

@media(max-width: 1000px)
    .card
        width: 28vw !important
        &:nth-child(1)
            transform: translate3d(-29vw, 0, 46px) rotateY(375deg) !important
        &:nth-child(2)
            transform: translate3d(0, 0, 19px) rotateY(360deg) !important
        &:nth-child(3)
            transform: translate3d(29vw, 0, 46px) rotateY(345deg) !important
</style>
