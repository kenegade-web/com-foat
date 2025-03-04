<template lang="pug">
include ../../assets/pug/index
include ../../assets/pug/golf
.game-module
    ModulesWindMeter
    .dev
        p power: 
            small {{golfPower}}
        p direction: 
            small {{golfDirection}}
        p wind: 
            small {{`${golfWind[0]}${golfWind[1]}` }}
    .target-area(v-if='animate !== "reset"')
        +courseGolf
</template>

<script>
import { mapState } from 'vuex'
import { golfGame } from '../../assets/gsap/golf'
export default {
    mixins: [golfGame],
    mounted() {
        this.$store.commit('setAnimate', 'bgIn')
        this.setGolf() // start golf
    },
    watch: {
        shotStatus(val) { },
    },
    computed: {
        ...mapState(['animate', 'question', 'score', 'answer', 'summary', 'roundScore', 'golfPower', 'golfDirection', 'golfWind']),
        title() { },
        scoreUpdate() { },
    },
    methods: {
        handleView(val) {
            this.$store.commit('handleView')
        },
    },
}
</script>

<style lang="sass" scoped>
.game-module
    position: absolute
    width: 100%
    height: 100%
    z-index: 10
    .feedback
        @include paris-font
        opacity: 0
        scale: 0.5
        position: fixed
        display: flex
        flex-direction: column
        background: radial-gradient(rgb(0 0 0 / 66%), transparent 40%)
        width: 100%
        height: 100vh
        font-size: 4rem
        color: white
        align-content: center
        justify-content: center
        z-index: 1000
    .target-area
        height: 100%
    .summary
        display: grid
        grid-template-rows: 0.5fr auto 1.5fr
        width: 80%
        max-width: 900px
        height: auto
        border-radius: 2px
        border: 1px solid
        box-shadow: 0 0 10px black
        color: $cb-white
        opacity: 0 //
        // translate: 0 35% //
        background: transparentize(#00070d, 0.2)
        background-size: 100%
        background-position: top, bottom
        background-repeat: no-repeat
        position: absolute
        header, section, footer
            @include flex-center
            padding: 0 5%
        header
            padding-top: 5%
            h1
                @include paris-font
                font-weight: 500
                font-size: 3rem
                letter-spacing: 1px
                text-transform: uppercase
                text-shadow: 4px -4px 0 rgb(0 0 0 / 0.15), 4px 4px 0 rgb(0 0 0 / 0.15), -4px 4px 0 rgb(0 0 0 / 0.15), -4px -4px 0 rgb(0 0 0 / 0.15)
        section
            @include x-font
            max-width: 850px
            margin: auto
            flex-flow: column
            h1
                @include paris-font
                font-size: 2rem
                text-transform: uppercase
                font-weight: 400
                margin-bottom: 2rem
            p
                font-size: 2.5rem
                font-weight: 500
                letter-spacing: 1px
                line-height: 1.35
                text-shadow: 0 0 30px rgb(0 34 17 / 80%)
                span
                    font-family: "Paris 2024", sans-serif
                    font-size: 3.5rem
                    font-weight: 500
            .response
                display: grid
                grid-template-rows: auto
                height: 100%
                width: 100%
                justify-content: center
                align-content: space-around
                img
                    max-height: 220px
                    border-radius: 2px
                    margin: 2rem auto
                    border: 5px solid $cb-white
                p
                    font-size: 1.55rem
                    padding-bottom: 1rem
        footer
            button
                color: $cb-white
                max-width: 550px
    .dev
        font-size: 1.3rem
        position: absolute
        top: 0
        left: 10px
        color: yellow
        img
            width: 50px
            height: 50px
</style>
