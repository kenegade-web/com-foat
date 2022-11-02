<template lang="pug">
.howto-module
    .steps
        .card.card1
            object(data='img/step1.svg')
        .card.card2
            object(data='img/step2.svg')
        .card.card3
            object(data='img/step3.svg')
</template>

<script>
import { mapState } from 'vuex'
export default {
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
        box-shadow: 0 0 14px transparentize(white, 0.4), 0 0 60px transparentize($st-dark, 0.8)
    .path
        stroke: white
        stroke-width: 12px
        fill: transparentize($st-dark, 0.5)
    .glow
        filter: url(#blur)

@media(max-width: 1000px)
    // .card
    //     width: 28vw !important
    //     &:nth-child(1)
    //         transform: translate3d(-29vw, 0, 46px) rotateY(375deg) !important
    //     &:nth-child(2)
    //         transform: translate3d(0, 0, 19px) rotateY(360deg) !important
    //     &:nth-child(3)
    //         transform: translate3d(29vw, 0, 46px) rotateY(345deg) !important
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .howto-module
        margin-top: -10vh
        .steps
            flex-flow: column
            .card
                position: relative
                width: 40% !important
                margin: 0.5rem auto
                transform-origin: 50% 50% !important
                transform: none !important
                object
                    display: flex

</style>
