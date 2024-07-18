<template lang="pug">
include ../assets/pug/index

.game-module
    .arena-area
    .target-area(v-if='animate !== "reset"')
        img#keeper(src='~static/keeper.svg')
        .goal-wrap
            img(src='~static/goal.svg')
    .summary(v-if='summary && !halftime')
        header
            h1(v-html='title') {{  title }}
        section
            p(v-html='scoreUpdate')
        footer.halftime(v-if='question === 3')
            button(@click='handleView("halftime")').primary Watch Halftime Show
            button(@click='handleView').secondary Skip Halftime Show
        footer(v-else-if='question === 5')
            button(@click='handleView').primary Postgame Wrap-Up
        footer(v-else)
            button(@click='handleView').primary Start The {{ quarters }} Quarter
    .summary.halftime(v-if='halftime')
        header
        section
            iframe(src='https://player.vimeo.com/video/795386585?loop=false&byline=false&portrait=false&title=false&speed=true&transparent=0&gesture=media&autoplay=1' allowfullscreen allowtransparency autoplay allow='autoplay')
        footer
            .vidProgress(:style='length')
            
</template>

<script>
import { mapState } from 'vuex'
export default {
    mounted() {
        this.$store.commit('setAnimate', 'bgIn')
    },
    updated() {
        if (this.halftime) {
            const iframe = document.querySelector('iframe')
            const player = new Vimeo.Player(iframe, {
                controls: false,
            })
            // console.log(player)
            player.setVolume('0.25')
            player.on('timeupdate', (vid) => {
                this.handleProgress(vid)
            })
        }
    },
    computed: {
        ...mapState(['animate', 'targets', 'question', 'currentScore', 'answer', 'halftime', 'summary', 'vidProgress', 'roundScore']),
        length() {
            return { width: `${this.vidProgress + 2}%` }
        },
        quarters() {
            return this.question === 1 ? '<span class="salt">1</span>st' : this.question === 2 ? '2nd' : this.question === 3 ? '3rd' : '4th'
        },
        title() {
            return this.roundScore >= 45 ? 'Touchdown!' : this.roundScore >= 8 ? '<span class="salt">1</span>st Down!' : 'Fumble!'
        },
        scoreUpdate() {
            if (this.summary) {
                //bonus
                if (this.currentScore.length === 3) {
                    let num = new Array(24).fill(1)
                    setTimeout(() => {
                        num.forEach((n, i) => {
                            setTimeout(() => {
                                this.$store.commit('setScore', n)
                            }, 50 * i + 1)
                        })
                    }, 2500)
                    return `You Scored <span style="font-family: 'sporty-pro' !important; font-size: 3.5rem !important; font-weight: 500;">${this.answer ? '48' : '24'
                        }</span> this quarter!<span style="display: block;height: 35px;"></span>And a <span style="font-family: 'sporty-pro' !important; font-size: 3rem !important; font-weight: 500;">24</span> Point Bonus!`
                } else {
                    // add score
                    return `You Scored <span style="font-family: 'sporty-pro' !important; font-size: 3.5rem !important; font-weight: 500;">${this.roundScore}</span> points this quarter!`
                }
            }
        },
    },
    methods: {
        handleView(val) {
            val === 'halftime' ? this.$store.commit('handleNext') : this.$store.commit('handleView')
        },
        handleProgress(vid) {
            vid.percent >= 0.95 && this.$store.commit('setAnimate', 'halftime')
            this.$store.commit('setVidProgress', Math.round(vid.percent * 100))
            // console.log(Math.round(vid.percent * 100))
            // this.$store.commit('handlePlay', 'vidProgress')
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
    .target-area, .arena-area
        position: absolute
        display: flex
        justify-content: center
        width: 100%
        height: 100%
        .targets
        #keeper
            // scale: 1
            height: 150px
            transform: translate(-30%, 30vh)
            position: relative
            overflow: visible
            z-index: 2
            // position: fixed
            // left: 50%
            
            // width: 355px
            // top: 50%
            // transform: translate(-50%, -10%)
            // box-sizing: border-box
        .goal-wrap
            position: fixed
            left: 50%
            
            width: 355px
            top: 50%
            transform: translate(-50%, -10%)
            box-sizing: border-box
            //transform: translateY(50%)

        //     #goal
        //         width: 100%
        //         position: relative
        //         top: -5%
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
        color: $fb-white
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
                    border: 5px solid $fb-white
                p
                    font-size: 1.55rem
                    padding-bottom: 1rem
        footer
            button
                color: #00070d
                max-width: 550px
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
                        color: $fb-white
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
