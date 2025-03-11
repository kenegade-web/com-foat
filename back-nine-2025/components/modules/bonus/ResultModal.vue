<template lang="pug">
.vertical-modal
    .modal.bonus
        img.cad-e(src='~/static/bonus/cad-e-alt.svg')
        span(v-if="!this.fact")
            h3(v-html='data[this.resultSet].title')
            p.mt-2.mb-8.mx-auto(v-html='data[this.resultSet].copy' v-if="this.resultSet == 'sand' || this.resultSet == 'water'")
            p.my-8.mx-auto(v-else) You landed on the green and your distance from the hole was:<br><span>{{golfResultString}}</span>
        span(v-else)
            h3 Did you know?
            p.mt-2.mb-8.mx-auto(v-html='data[this.resultSet].facts[this.factIndex]')
        footer(v-if="this.resultSet == 'sand' || this.resultSet == 'water' || this.fact")
            button.w-full(@click='handleNext' v-if="this.golfSwings < 3") NEXT SHOT
            button.w-full(@click='handleView' v-else) FINISH
        footer(v-else)
            button.w-full(@click='handleFact') NEXT
</template>

<script>
import { mapState, mapGetters } from 'vuex';

export default {
    computed: {
        ...mapState(['view','golfResultString', 'golfResultRaw', 'golfFinalResultRaw', 'golfLanding', 'golfSwings', 'factIndex']),
        ...mapGetters({ data: 'golfShotResultData' }),
        resultSet() {
            switch (true) {
                case (this.golfLanding == 'sand'):
                    return 'sand'
                case (this.golfLanding == 'water'):
                    return 'water'
                case (this.golfResultRaw <= 60):
                    return 'best'
                case (this.golfResultRaw > 60 && this.golfResultRaw <= 200):
                    return 'better'
                case (this.golfResultRaw > 200):
                    return 'okay'
            }
        },
    },
    data() {
        return {
            fact: false,
        }
    },
    mounted() {
        // gsa
        this.$store.commit('handleAnimate', 'showModal')
    },
    methods: {
        handleView() {
            this.$store.commit('handleAnimate', 'endModal')
        },
        handleFact() {
            this.fact = true
        },
        handleNext() {
            this.$store.commit('setVideo', false)
            this.$store.commit('showResult', false)
            this.$store.commit('handleWatched', false)
            this.$store.commit('handleFactIndex')
            this.$store.commit('handleAnimate', 'golfVideo')
            // setTimeout(() => {
            //     setTimeout(() => {
            //     }, 1000)
            // }, 1000)
        },
    },
}
</script>

<style lang="sass" scoped>
.vertical-modal
    @include flex-center
    position: absolute
    width: 100%
    height: 100%
    z-index: 1000
    background: color.scale($cb-primary, $alpha: -75%)
    .modal
        @include flex-center-absolute
        width: 85vw
        height: auto
        max-width: 575px
        min-height: auto // global .modal
        aspect-ratio: 1
        flex-flow: column
        justify-content: center
        border-radius: 100%
        padding: 0 2.5%
        background: radial-gradient(circle at top, #0d62ff 27%, #192f61 170%)
        border: 3px solid $cb-white
        box-shadow: 0 0 20px $cb-primary
        transform: translateY(-5%)
        color: white
        font-weight: 300
        img
            margin-top: -2vh
            &.cad-e
                // @include slowrotate
                max-width: 100px
        span
            h3
                font-size: 2rem
                font-weight: 500
                text-align: center
                margin: 0 auto
            p
                width: 85%
                font-size: 1.5rem
                span
                    display: block
                    font-weight: 800
                    letter-spacing: -4px
                    font-size: 5rem
                    color: $cb-secondary
                    margin-bottom: -1rem
        footer
            @include flex-center
            width: 100%
            button
                background: $cb-white
                color: $cb-primary
                font-weight: 400
                max-width: 250px
                &:hover
                    background: $cb-green
                    color: $cb-primary
@media only screen and (min-device-width: 320px) and (max-device-width: 980px) and (orientation: portrait)
    .vertical-modal
        .modal
            margin: -20vh auto
@media only screen and (max-device-width: 480px) and (orientation: portrait)
    .vertical-modal
        .modal
            width: 94%    
</style>
