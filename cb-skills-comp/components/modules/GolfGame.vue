<template lang="pug">
include ../../assets/pug/index
.game-module
    .feedback(v-if="!summary")
        //shotStatus comes from handleShot() in soccer.js
        p {{shotStatus}}
    .target-area(v-if='animate !== "reset"')
        //- +archeryTarget
    .summary(v-if='summary')
        header
            h1(v-html='title')
        section
            p(v-html='scoreUpdate')
        footer
            button(@click='handleView').primary On to Bercy Arena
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
                    return `You scored <span class="scorespan">${this.roundScore}</span> points in archery.<br>That brings your total score to ${this.score + this.roundScore}!`
            } else {
                return ''
            }
        },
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
    position: relative
    height: 100%
    width: 100%
    z-index: 100
    display: flex
    justify-content: center
    opacity: 0 //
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
@media only screen and (min-device-width: 360px) and (min-device-height: 800px) and (orientation: portrait)
    .game-module
        flex-basis: auto
        .target-area
            #archeryTarget
                height: 110px
                transform: translateY(30vh)
        .feedback
            background: radial-gradient(rgb(0 0 0 / 66%), transparent 60%)
            font-size: 3.5rem
        .summary
            grid-template-rows: 0.5fr 1.5fr 1fr
            width: 92%
            height: 100%
            max-height: 80%
            header
                h1
                    font-size: 4rem
            section
                p
                    font-size: 3rem
                    line-height: 1.2
                    span.scorespan
                        font-size: 2.5rem
            footer
                button
                    font-size: 1.75rem


@media only screen and (min-device-height: 844px) and (orientation: portrait)
    .game-module
        flex-basis: lizard
        .feedback
            font-size: 4rem
        .target-area
            #archeryTarget
                height: 110px
                transform: translateY(32vh)
        
@media only screen and (min-device-width: 412px) and (min-device-height: 895px) and (orientation: portrait)
    .game-module
        flex-basis: auto
        .feedback
            font-size: 4rem
        .target-area
            #archeryTarget
                height: 113px
                transform: translateY(31.5vh)

@media only screen and (min-device-width: 1024px) and (min-device-height: 1024px)
    .game-module
        flex-basis: monkey
        .feedback
            font-size: 4rem
        .target-area
            #archeryTarget
                height: 85px
                transform: translateY(31vh)

@media only screen and (min-device-width: 1280px) and (min-device-height: 720px) and (orientation: landscape)
    .game-module
        flex-basis: giraffe
        .target-area
            #archeryTarget
                height: 80px
                transform: translateY(31vh)

@media only screen and (min-device-width: 1280px) and (min-device-height: 960px) and (orientation: landscape)
    .game-module
        flex-basis: zebra
        .target-area
            #archeryTarget
                height: 90px
                transform: translateY(29vh)

@media only screen and (min-device-width: 1280px) and (min-device-height: 1024px) and (orientation: landscape)
    .game-module
        flex-basis: kangaroo
        .target-area
            #archeryTarget
                height: 100px
                transform: translateY(31vh)

@media only screen and (min-device-width: 1366px) and (min-device-height: 768px) and (orientation: landscape)
    .game-module
        flex-basis: squirrel
        .target-area
            #archeryTarget
                height: 80px
                transform: translateY(30vh)

@media only screen and (min-device-width: 1440px) and (min-device-height: 768px) and (orientation: landscape)
    .game-module
        flex-basis: squirreler
        .target-area
            #archeryTarget
                height: 80px
                transform: translateY(31vh)

@media only screen and (min-device-width: 1536px) and (min-device-height: 864px) and (orientation: landscape)
    .game-module
        flex-basis: elephant
        .target-area
            #archeryTarget
                height: 90px
                transform: translateY(31vh)

@media only screen and (min-device-width: 1920px) and (min-device-height: 1080px) and (orientation: landscape)
    .game-module
        flex-basis: zebra   
        .target-area
            #archeryTarget
                height: 100px
                transform: translateY(30vh)

@media only screen and (min-device-width: 2550px) and (min-device-height: 1080px) and (orientation: landscape)
    .game-module
        flex-basis: chimpanzee   
        .target-area
            #archeryTarget
                height: 110px
                transform: translateY(30vh)

@media only screen and (min-device-width: 2550px) and (orientation: landscape)
    .game-module
        .target-area
            #archeryTarget
                height: 140px
                transform: translateY(29vh)
</style>
