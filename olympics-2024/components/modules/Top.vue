<template lang="pug">
.top-module(:class='view')
    .timer(v-if='(view === "soccer" || view === "basketball") && !summary')
        .bonus-wrap
            .score-wrap
                span#bonusScore {{ timeBonus }}
            .timer-wrap
                span Time Bonus
                .timer-bar-wrap
                    span#timer-bar
    .score.top(v-if='(view === "soccer" || view === "archery" || view === "basketball") && !summary')
        p(:class='view') {{ roundScore }} 
        .throws(v-if='view === "soccer" && !summary || view === "archery"')
            img.throw(v-for='icon in throws' src='soccer-icon.svg' v-if='view === "soccer"')
            img.arrow(v-for='icon in throws' src='arrow-icon.svg' v-if='view === "archery"')
            img.bball(v-for='icon in throws' src='basketball-icon.svg' v-if='view === "basketball"')
</template>
<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({}),
        ...mapState(['view', 'targets', 'score', 'roundScore', 'throws', 'currentScore', 'summary', 'timeBonus']),
        link() {
            return 'https://renegadecommunications.com?utm_source=snowball-fight&utm_medium=game&utm_campaign=biggame'
        },
    },
}
</script>

<style lang="sass" scoped>
.top-module
    position: absolute
    display: flex
    justify-content: end
    width: 100%
    padding: 2rem
    top: 4px
    text-align: left
    z-index: 1
    &.soccer
        justify-content: space-between
    img.top
        &:nth-child(1)
            width: 96px
            height: 96px
            left: 3px
            top: 13px
            position: absolute
        &:nth-child(2)
            width: 100%
            max-width: 560px
            margin-top: -10px
    .bonus-wrap
        position: relative
        .score-wrap
            height: 75px
            width: 75px
            background: radial-gradient(#173061, transparent 110%)
            border: 3px transparentize($cb-white, .2) solid
            display: flex
            align-items: center
            justify-content: center
            border-top-left-radius: 40px
            span#bonusScore
                @include paris-font
                font-size: 2em
                color: white
                margin-top: -6px
                margin-left: 10px
                .basketball &
                    margin-top: 0
                    font-size: 1.8em
        .timer-wrap
            position: absolute
            top: .9rem
            left: 4.5rem
            display: flex
            flex-direction: column
            height: 75px
            &>span
                position: absolute
                margin-left: 1.5rem
                display: inline-block
                color: transparentize($cb-dark, .2)
                top: 6px
                text-transform: uppercase
            .timer-label
                @include paris-font
                font-size: 1.2em
                color: white
            .timer-bar-wrap
                width: 250px
                height: 50px
                background: transparentize($cb-dark, .2)
                border-bottom-right-radius: 20px
                border: white 3px solid
                z-index: -1
                display: flex
                overflow: hidden
                span#timer-bar
                    display: inline-block
                    height: 99%
                    width: 100%
                    background: $cb-white
                    top: 8px
    .score
        @include paris-font
        position: relative
        display: flex
        flex-flow: column
        justify-content: center
        align-items: center
        width: 25%
        max-width: 175px
        height: 100px
        border: 4px solid white
        background: rgb(0 0 0 / 35%)
        border-radius: 2px
        border-top-right-radius: 20px
        line-height: 1
        right: 2rem
        color: white
        font-size: 4.35rem
        font-weight: 400
        // text-shadow: 4px -4px 0 rgb(0 0 0 / 0.15), 4px 4px 0 rgb(0 0 0 / 0.15), -4px 4px 0 rgb(0 0 0 / 0.15), -4px -4px 0 rgb(0 0 0 / 0.15)
        p
            margin-top: 14px
            position: absolute
            width: 100%
            text-align: center
            &:before
                width: 100%
                text-align: center
                position: absolute
                top: -8px
                font-size: 1rem
                left: 0
            &.archery
                &:before
                    content: 'ARCHERY SCORE: '
            &.soccer
                &:before
                    content: 'SOCCER SCORE: '
            &.basketball
                &:before
                    content: 'BASKETBALL SCORE: '
        .throws
            display: flex
            justify-content: center
            align-items: center
            width: 175px
            height: 35px
            margin-top: 175px
            padding: 1.5rem 0
            border: 4px solid white
            background: rgb(0 0 0 / 35%)
            border-radius: 2px
            border-bottom-right-radius: 20px
            position: absolute
            .throw
                width: 32px
                position: relative
            .arrow
                width: 40px
                position: relative
                margin: -6px
            .bball
                width: 18%
                padding: 0 2% 0 0
                margin-top: 0.1rem
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .top-module
        position: absolute
        display: flex
        width: 85%
        padding: .5rem
        top: 4px
        text-align: left
        z-index: 1
        &.soccer
            justify-content: center
            flex-direction: column-reverse
        &.basketball
            justify-content: center
            flex-direction: column-reverse
        img.top
            &:nth-child(1)
                width: 96px
                height: 96px
                left: 3px
                top: 13px
                position: absolute
            &:nth-child(2)
                width: 100%
                max-width: 560px
                margin-top: -10px
        .score
            width: 100%
            max-width: none
            right: 0
            flex-flow: row wrap
            justify-content: end
            border-top-right-radius: 15px
            border-top-left-radius: 15px
            .throws
                display: grid
                grid-template-columns: 1fr 1fr
                width: 20%
                height: initial
                background: none
                border: none
                border-bottom-right-radius: 10px
                border-bottom-left-radius: 10px
                margin-top: 0
                padding: 0
                position: relative
                img.throw
                    width: 30px
                    margin: auto
        .bonus-wrap
            display: flex
            width: 100%
            .score-wrap
                width: 20%
                height: 60px
                border-bottom-left-radius: 40px
                border-top-left-radius: 0
                border-color: #fff
                span#bonusScore
                    font-size: 1.5em
                    margin-top: -5px
                    margin-left: 5px
            .timer-wrap
                width: 80%
                position: relative
                top: 0
                left: 0
                display: flex
                height: 60px
                span
                    font-size: 1.3em
                    // color: white
                .timer-bar-wrap
                    width: 100%
                    height: 60px
                    border-bottom-right-radius: 40px
</style>
