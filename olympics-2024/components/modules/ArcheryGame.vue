<template lang="pug">
include ../../assets/pug/index
.game-module
    .feedback(v-if="!summary")
        //shotStatus comes from handleShot() in soccer.js
        p {{shotStatus}}
    .target-area(v-if='animate !== "reset"')
        +archeryTarget
    .summary(v-if='summary')
        header
            h1(v-html='title')
        section
            p(v-html='scoreUpdate')
        footer
            button(@click='handleView').primary Postgame Wrap-Up
</template>

<script>
import { mapState } from 'vuex'
import { archeryGame } from '../../assets/gsap/archery'
export default {
    mixins: [archeryGame],
    mounted() {
        this.$store.commit('setAnimate', 'bgIn')
        this.setBoard()// temp
    },
    watch: {
        shotStatus(val) {
            console.log(val)
            val === 'Bullseye - 25 Points!' || val === 'Red Ring - 15 Points'  ||  val === 'Blue Ring - 10 Points' ||  val === 'Black Ring - 5 Points' || val === 'Missed' ?
            gsap.to('.feedback', { opacity: 1, scale: 1, duration: .25, ease: "back.easeOut" }) :
            gsap.to('.feedback', {
                opacity: 0, scale: 0.5, duration: .25, ease: "back.easeIn", onComplete: () => {
                    this.$store.commit('handleSummary')
                }
            })
        }
    },
    computed: {
        ...mapState(['animate', 'question', 'score', 'answer',  'summary', 'roundScore']),
        title() {
            return this.roundScore >= 75 ? 'Hot Shot!' : this.roundScore >= 20 ? 'Nice Work!' : 'Off-Target'
        },
        scoreUpdate() {
            if (this.summary) {
                    return `You Scored <span style="font-family: 'sporty-pro' !important; font-size: 3.5rem !important; font-weight: 500;">${this.roundScore}</span> points in archery!<br>That brings your total score to ${this.score}!`
            } else {
                return ''
            }
        },
    },
    methods: {
        handleView(val) {
            val === 'halftime' ? this.$store.commit('handleNext') : this.$store.commit('handleView')
        },
    },
}
</script>

<style lang="sass" scoped>
.game-module
    position: relative
    height: 100%
    width: 100%
    z-index: 100
    display: flex
    justify-content: center
    opacity: 0 //
    .feedback
            opacity: 0
            scale: 0.5
            position: fixed
            display: flex
            flex-direction: column
            background: radial-gradient(rgb(0 0 0 / 66%), transparent 40%)
            width: 100%
            height: 100vh
            font-size: 3rem
            color: white
            align-content: center
            justify-content: center
            z-index: 1000
    .target-area
        position: absolute
        display: flex
        justify-content: center
        width: 100%
        height: 100%
        #archeryTarget
            // scale: 1
            height: 100px
            transform: translateY(29vh)
            position: relative
            overflow: visible
            z-index: 2
    .summary
        display: grid
        grid-template-rows: 0.5fr auto 1.5fr
        width: 80%
        max-width: 900px
        height: auto
        border-radius: 2px
        border: 4px solid
        color: $cb-white
        opacity: 0 //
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
                font-family: 'sporty-pro', sans-serif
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
                font-family: 'sporty-pro', sans-serif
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
@media only screen and (min-device-width: 320px) and (max-device-width: 600px) and (orientation: portrait)
    .game-module
        margin-top: 2.5rem
        .arena, .targets
            max-width: 92%
        .arena-area *
            -webkit-perspective: 1000
            -webkit-backface-visibility: hidden
            -webkit-transform: translate3d(0,0,0)

        .summary
            grid-template-rows: 0.5fr 2.5fr 2fr
            width: 92%
            height: 100%
            max-height: 80%
            header
                h1
                    font-size: 3rem
            section
                height: 100%
                p
                    font-size: 2.5rem
                    line-height: 1
            footer
                button
                    height: 90px
                    max-width: 98%
                &.halftime
                        flex-flow: column
                        button
                            &.primary, &.secondary
                                max-width: 98%
            &.halftime
                top: auto
</style>
