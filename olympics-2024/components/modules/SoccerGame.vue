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
            button(@click='handleView').primary Let's Head to Invalides 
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
            val === 'Blocked!' || val === 'GOOAAALLLL!!!!' ||  val === 'Missed!' ?
                gsap.to('.feedback', { opacity: 1, scale: 1, duration: .20, ease: "back.easeOut" }) :
                 gsap.to('.feedback', {
                    opacity: 0, scale: 0.5, duration: .20, ease: "back.easeIn", onComplete: () => {
                        this.$store.commit('handleSummary')
                    }
                 })
            switch (val) {
                case 'Blocked!':
                case 'Missed!':
                    this.$store.dispatch('audio/handleAudio',{mode:'play', audioId:'soccer_miss'})
                    break
                case 'GOOAAALLLL!!!!':
                    this.$store.dispatch('audio/handleAudio',{mode:'play', audioId:'soccer_goal'})
                    break
            }
        }
    },
    computed: {
        ...mapState(['animate', 'question', 'score', 'answer', 'summary', 'roundScore', 'gamePart']),
        title() {
            return this.roundScore >= 75 ? 'Great Game!' : this.roundScore >= 20 ? 'Nice Work!' : 'Off-Target'
        },
        scoreUpdate() {
            if (this.summary) {
                    return `You scored <span class="scorespan">${this.roundScore}</span> points in football!`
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
        @include paris-font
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
                // max-width: 550px

@media only screen and (min-device-width: 360px) and (min-device-height: 775px) and (orientation: portrait)
   .game-module
        flex-basis: inherit
        .target-area
            #keeper
                height: 135px
                transform: translate(-30%, 36vh)
                &.stand
                    height: 140px
                    bottom: 0px
            .goal-wrap
                width: 315px
                top: 57%
        .feedback
            font-size: 4rem
        .summary
            grid-template-rows: 0.5fr 1.5fr 1fr
            width: 92%
            height: 100%
            max-height: 80%
            header
                h1
                    font-size: 4.5rem
            section
                p
                    font-size: 3rem
                    line-height: 1.5
                    span.scorespan
                        font-size: 2.5rem
            footer
                button
                    max-width: 70%
                    font-size: 1.7rem
                    height: 100px

@media only screen and (min-device-width: 390px) and (min-device-height: 844px) and (orientation: portrait)
    .game-module
        flex-basis: monkey
        .target-area
            #keeper
                height: 140px
                transform: translate(-30%, 36vh)
                &.stand
                    height: 145px
                    bottom: 0px
            .goal-wrap
                width: 315px
                top: 57%
@media only screen and (min-device-width: 420px) and (min-device-height: 940px) and (orientation: portrait)
    .game-module
        flex-basis: monkey
        .target-area
            #keeper
                height: 145px
                transform: translate(-30%, 37vh)
                &.stand
                    height: 150px
                    bottom: 3px
            .goal-wrap
                width: 345px
                top: 58%


@media only screen and (min-device-width: 1280px) and (min-device-height: 720px) 
    .game-module
        .target-area
            #keeper
                height: 110px
                transform: translate(-30%, 30vh)
                &.stand
                    height: 115px
                    bottom: 0
            .goal-wrap
                width: 285px
                top: 50%
@media only screen and (min-device-width: 1280px) and (min-device-height: 960px)
    .game-module
        .target-area
            #keeper
                height: 110px
                transform: translate(-30%, 34vh)
                &.stand
                    height: 115px
                    bottom: 0
            .goal-wrap
                width: 300px
                top: 54%

@media only screen and (min-device-width: 1280px) and (min-device-height: 1024px) 
    .game-module
        .target-area
            #keeper
                height: 145px
                transform: translate(-30%, 32vh)
                &.stand
                    height: 150px
                    bottom: 5px
            .goal-wrap
                width: 355px
                top: 52%
@media only screen and (min-device-width: 1366px) and (min-device-height: 768px) 
    .game-module
        .target-area
            #keeper
                height: 135px
                transform: translate(-30%, 30vh)
                &.stand
                    height: 135px
                    bottom: 0px
            .goal-wrap
                width: 310px
                top: 49%
@media only screen and (min-device-width: 1600px) and (min-device-height: 900px) 
    .game-module
        .target-area
            #keeper
                height: 125px
                transform: translate(-30%, 31vh)
                &.stand
                    height: 125px
                    bottom: 0px
            .goal-wrap
                width: 310px
                top: 51%
@media only screen and (min-device-width: 810px) and (min-device-height: 1080px) and (orientation: portrait)
    .game-module
        .target-area
            #keeper
                height: 135px
                transform: translate(-30%, 33vh)
                &.stand
                    height: 135px
                    bottom: 0px
            .goal-wrap
                width: 360px
                top: 51%
@media only screen and (min-device-width: 2550px) and (min-device-height: 1080px) and (orientation: landscape)
    .game-module
        .target-area
            #keeper
                height: 185px
                transform: translate(-30%, 26vh)
                &.stand
                    height: 185px
                    bottom: 0px
            .goal-wrap
                width: 430px
                top: 42%
@media only screen and (min-device-width: 2550px) and (min-device-height: 1440px) and (orientation: landscape)
    .game-module
        .target-area
            #keeper
                height: 210px
                transform: translate(-30%, 33vh)
                &.stand
                    height: 210px
                    bottom: 0px
            .goal-wrap
                width: 550px
                top: 50%




    // .game-module
    //     margin-top: 2.5rem
    //     .arena, .targets
    //         max-width: 92%
    //     .arena-area *
    //         -webkit-perspective: 1000
    //         -webkit-backface-visibility: hidden
    //         -webkit-transform: translate3d(0,0,0)

    //     .summary
    //         grid-template-rows: 0.5fr 2.5fr 2fr
    //         width: 92%
    //         height: 100%
    //         max-height: 80%
    //         header
    //             h1
    //                 font-size: 3rem
    //         section
    //             height: 100%
    //             p
    //                 font-size: 2.5rem
    //                 line-height: 1
    //         footer
    //             button
    //                 height: 90px
    //                 max-width: 98%
    //             &.halftime
    //                     flex-flow: column
    //                     button
    //                         &.primary, &.secondary
    //                             max-width: 98%
    //         &.halftime
    //             top: auto
</style>
