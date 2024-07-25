<template lang="pug">
include ../../assets/pug/index
.game-module
    .feedback(v-if="!summary")
        //shotStatus comes from handleShot() in soccer.js
        p {{shotStatus}}
    .target-area(v-if='animate !== "reset"')
        //goalStatus comes from handleKeeper() in soccer.js
        #keeper(:class='goalStatus')
            img(v-if='goalStatus === "play"', src='~static/keeper.svg')
            img(v-if='goalStatus === "stand"', src='~static/keeper-stand.svg')
            img(v-if='goalStatus === "dive"', src='~static/keeper-dive.svg')
            img(v-if='goalStatus === "dive-left"', src='~static/keeper-dive-left.svg')
            img(v-if='goalStatus === "middle-fall"', src='~static/keeper-middle-fall.svg')
        .goal-wrap
            img.absolute(src="~static/goal-pipes.svg")
            img(src='~static/goal.svg')
    .summary(v-if='summary')
        header
            h1(v-html='title') {{  title }}
        section
            p(v-html='scoreUpdate')
        footer
            button(@click='handleView').primary Let's Head to Les Invalides
</template>

<script>
import { mapState } from 'vuex'
import { gsap } from 'gsap'
import { soccerGame } from '../../assets/gsap/soccer'
export default {
    mixins: [soccerGame],
    mounted() {
    this.$store.commit('setAnimate', 'bgIn')
        this.setBoard()// temp
    },
    watch: {
        shotStatus(val) {
            console.log(val)
            val === 'Blocked!' || val === 'GOOOOAAAALLLLL!!!!' ||  val === 'Missed!' ?
                gsap.to('.feedback', { opacity: 1, scale: 1, duration: .25, ease: "back.easeOut" }) :
                 gsap.to('.feedback', {
                    opacity: 0, scale: 0.5, duration: .25, ease: "back.easeIn", onComplete: () => {
                        this.$store.commit('handleSummary')
                    }
                })
        }
    },
    computed: {
        ...mapState(['animate', 'question', 'score', 'answer', 'summary', 'roundScore', 'gamePart']),
        title() {
            return this.roundScore >= 75 ? 'Great Game!' : this.roundScore >= 20 ? 'Nice Work!' : 'Off-Target'
        },
        scoreUpdate() {
            if (this.summary) {
                    return `You Scored <span style="font-family: 'sporty-pro' !important; font-size: 3.5rem !important; font-weight: 500;">${this.roundScore}</span> points in soccer!`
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
    // translate: 0 50% //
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
    .target-area, .arena-area
        position: absolute
        display: flex
        justify-content: center
        width: 100%
        height: 100%
        #keeper
            height: 150px
            transform: translate(-30%, 30vh)
            position: relative
            z-index: 2
            &>img
                height: 100%
                overflow: visible
            &.stand
                height: 165px
                bottom: 14px
        .goal-wrap
            position: fixed
            left: 50%

            width: 355px
            top: 50%
            transform: translate(-50%, -10%)
            box-sizing: border-box
        .arena
            position: absolute
            filter: drop-shadow(0 0 60px rgb(0 0 0 / 40%))
            background-size: cover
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
                // max-width: 550px
            &.halftime
                button
                    max-width: 435px
                    font-size: 1.35rem
                    margin: 1rem
                    &.primary
                        max-width: 60%
                    &.secondary
                        max-width: 38%
                        font-size: 1.15rem
                        color: $cb-white
                        border: none
                        text-decoration: underline
                        text-underline-offset: 0.25rem
                        &:hover
                            opacity: 0.8
        &.halftime
            position: relative
            grid-template-rows: auto
            top: -15%
            section
                position: absolute
                max-width: 100%
                width: 100%
                height: 100%
                iframe
                    width: 100%
                    height: 100%
                    position: absolute
            footer
                height: 100%
                align-items: flex-end
                justify-content: flex-start
                padding: 0
                .vidProgress
                    display: none //
                    height: 10px
                    width: 0%
                    margin: 14px 8px
                    background: #3E3D89
                    z-index: 10
                button
                    z-index: 99
                    max-width: 98%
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
