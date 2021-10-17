<template lang='pug'>
.result-screen
    div(v-if='result === "win"')
        h1 Tower Takeover
        h3 You Took Over Every Tower!
        p You earned 300 MILES! Great job – those towers (and our competitors) can’t stand up to your mighty Xfinity Mobile knowledge.
        button(@click='handleRestart()') Play Again
    div(v-if='result === "lose"')
        h1 Tower Takeover
        h3 You Earned {{ currentScore }} Miles!
        p Not bad, but did you know you can earn up to 300 miles? Brush up on your XM knowledge, and see if you can take over every tower. Good luck!
        button(@click='handleRestart()') Play Again
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapState(['result', 'currentScore']),
        ...mapGetters({ data: 'results' }),
    },
    methods: {
        handleRestart() {
            this.$store.commit('handleRestart')
            this.$store.dispatch('audio/handleAudio', {
                mode: 'stop',
                audioId: 'music',
            })
        },
    },
}
</script>

<style lang='sass' scoped>
.result-screen
    @include flex-center
    @include x-font
    @include full
    z-index: 19
    div
        @include flex-center
        flex-direction: column
        width: 50%
        padding: 4rem
        background: $tt-blue
        border: 3px solid
        border-radius: 12px
        > *
            margin-bottom: 2rem
        h1
            font-size: 4rem
            text-transform: uppercase
        h3
            font-size: 2.25rem
            text-transform: uppercase
        p
            font-size: 1.5rem
        button
            border: 6px solid
            text-transform: uppercase
            border-radius: 50px
            padding: 1rem 2.5rem 0.6rem 2.5rem
            margin-top: 2rem
            margin-bottom: 0.5rem
            font-size: 2rem
            background: rgb(0 15 30 / 15%)
            z-index: 10
        @media (max-width:745px)
            width: 90%
</style>
