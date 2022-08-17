<template lang='pug'>
.hud-module
    .left
        .timer(v-if='view === "game"') {{ counter }}
    .center
        img.logo(v-if='view === "intro" || view === "outro"' src='img/logo.svg')
        h1(v-if='view === "howto"') How to Play
        h1(v-if='view === "game"') Round {{ round }}
    .right
        .meter(v-if='view === "game"')
            svg#meter(viewBox='0 0 150 38', width='100%', height='100%')
                path(d='M144,31h-11.83V6h11.83V31Z' :style='meterScore(9)' :class='currentClass(9)')
                path(d='M128.23,31h-11.83V6h11.83V31Z' :style='meterScore(8)' :class='currentClass(8)')
                path(d='M112.46,31h-11.83V6h11.83V31Z' :style='meterScore(7)' :class='currentClass(7)')
                path(d='M96.69,31h-11.83V6h11.83V31Z' :style='meterScore(6)' :class='currentClass(6)')
                path(d='M80.91,31h-11.83V6h11.83V31Z' :style='meterScore(5)' :class='currentClass(5)')
                path(d='M65.14,31h-11.83V6h11.83V31Z' :style='meterScore(4)' :class='currentClass(4)')
                path(d='M49.37,31h-11.83V6h11.83V31Z' :style='meterScore(3)' :class='currentClass(3)')
                path(d='M33.6,31h-11.83V6h11.83V31Z' :style='meterScore(2)' :class='currentClass(2)')
                path(d='M17.83,31H6V6h11.83V31Z' :style='meterScore(1)' :class='currentClass(1)')
                path(d='M144,2c2.21,0,4,1.79,4,4V31c0,2.21-1.79,4-4,4H6c-2.21,0-4-1.79-4-4V6c0-2.21,1.79-4,4-4H144m0-2H6C2.69,0,0,2.69,0,6V31c0,3.31,2.69,6,6,6H144c3.31,0,6-2.69,6-6V6c0-3.31-2.69-6-6-6h0Z' fill='#fff')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    mounted() { },
    computed: {
        ...mapGetters({}), ...mapState(['view', 'round', 'question', 'correct', 'incorrect', 'counter']),
    },
    methods: {
        meterScore(val) {
            if (this.correct.includes(val)) {
                return { fill: '#31d400' }
            }
            if (this.incorrect.includes(val)) {
                return { fill: '#ff0055' }
            }
        },
        currentClass(val) {
            return val === this.question && 'current'
        },
    }
}
</script>

<style lang='sass' scoped>
.hud-module
    display: flex
    width: 100%
    & > *
        display: flex
        justify-content: center
        align-items: center
        & > div
            display: flex
            justify-content: center
            align-items: center
            color: white
            width: 50%
            min-width: 160px
            height: 60px
            background-color: $mm-primary
            border-radius: 18px
            box-shadow: 0 0 60px white
    .left
        justify-content: flex-end
        flex: 1
        .timer
            padding-top: 5px
    .center
        flex: 1.5
        h1
            font-size: 4rem
            text-transform: uppercase
            color: $mm-primary
            padding-top: 0.75rem
            text-shadow: 0 0 60px transparentize(white, 0.2)
            white-space: nowrap
        img.logo
            width: 470px
            height: auto
    .right
        justify-content: flex-start
        flex: 1
        .meter
            padding: 0.75rem
            path:not(:last-child)
                fill: #7368eb
                &.current
                    fill: white
                    
@media only screen and (max-height: 650px) and (min-width: 1200px)
    .hud-module
        .center img.logo
            width: 70%
            padding-top: 1rem
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .hud-module
        height: 80%
        align-items: flex-start
        & > *
            justify-content: center
        .center
            h1
                transform: translatey(-15%)
            img.logo
                width: initial
                padding-top: initial
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .hud-module
        flex-flow: column
        .left
            flex: 50%
            margin: 0 2rem
            padding: 0 1rem 0 0
            order: 2
            justify-content: flex-start
        .center
            width: 100%
            flex: 1
            order: 1
        .right
            flex: 50%
            margin: -60px 2rem 0 2rem
            padding: 0 0 0 1rem
            order: 3
            justify-content: flex-end
</style>
