<template lang='pug'>
.outro-module(:style='modalSize')
    header
        span(@click='handleExit')
            h3 Comcast Business
            h2.mt-5 <strong>Solutions Explorer:</strong><br>Haunted Escape Room
    section
        span(v-if='result === "win" && combo == false')
            h3(v-html='data.win.title')
            p(v-html='data.win.copy')
        span(v-else-if='result === "lose" && combo == false')
            h3(v-html='data.lose.title')
            p(v-html='data.lose.copy')
        span(v-else)
            h3(v-html='finish.title')
            p(v-html='finish.copy')
    footer
        .buttons(v-if='result === "win" && combo == false')
            button.secondary.xl(@click='handleNext(1)' v-html='data.win.button')
            button.secondary.xl(@click='goLeader' v-html='data.win.button2')
        .buttons(v-else-if='result === "lose" && combo == false')
            button.secondary.xl(@click='handleNext(3)' v-html='data.lose.button')
            button.secondary.xl(@click='handleNext(4)' v-html='data.lose.button2')
        .buttons(v-else)
            button.secondary.xl(@click='goLeader' v-html='finish.button')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'outroData', finish: 'finishData' }), ...mapState(['outro', 'modalSize', 'result', 'room', 'combo']),
    },
    methods: {
        handleNext(val) {
            val === 1 || val === 4
                ? this.$store.commit('handleNextRoom')
                : location.reload()
        },
        handleExit() {
            this.$store.commit('handleExit')
        },
        goLeader() {
            this.$store.dispatch('openLeaderboard')
        }
    },
}
</script>

<style lang='sass' scoped>
.outro-module
    @include flex-center-absolute
    flex-flow: column wrap
    min-height: 525px !important
    padding: 0 2.5%
    border-radius: 3rem
    background: color.scale($cb-primary, $alpha: -3%)
    z-index: 100
    header, section, footer
        @include flex-center
        font-family: montserrat, sans-serif
        font-size: 1.3rem
        line-height: 1.2
        height: 33.333%
        width: 100%
        color: $cb-white
        z-index: 100
    header
        flex-flow: column
        align-items: flex-start
        padding: 0 2.5%
        h3
            font-family: XReg, sans-serif
            font-size: 2.15rem
            line-height: 1.05
            margin-bottom: -0.15rem
            color: $cb-secondary
        h2, h1
            font-size: 2.2rem
            line-height: 1.05
            font-weight: 600
        h2
            strong
                font-weight: 500
        span
            text-align: left
            margin-top: -1%
            cursor: pointer
            opacity: 1
            transition: opacity 0.35s ease
            &:hover
                opacity: 0.78
    section
        text-align: left
        font-size: 1.25rem
        line-height: 1.25
        padding: 0 2.5%
        p
            padding: 0 7.5%
        h3
            font-size: 1.5rem
            font-weight: 700
            padding: 0 7.5% 10px 7.5%
    footer
        flex-flow: column
        p
            font-weight: 600
        .buttons
            @include flex-center
            justify-content: space-between
            width: 100%
            padding: 0 2.5%
            margin-top: 1rem
            button
                line-height: 1
                max-width: 48%
                &.xl
                    font-size: 1.15rem
                    height: 64px
    &.intro-3
        .buttons
            justify-content: center
    .overlay
        position: fixed
        width: 100%
        height: 100%
        z-index: 99
        cursor: pointer
@media (max-height: 650px)
    .outro-module
        width: 90% !important
        height: 80% !important
        padding-bottom: 1rem
        .br
            display: none
</style>
