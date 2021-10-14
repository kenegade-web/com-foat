<template lang='pug'>
.result-screen
    div
        h1 {{ data[result].title }}
        h3 {{ data[result].score }} {{ result === "win" ? "300" : currentScore }} {{ data[result].head }}
        p {{ data[result].subhead }}
        button(@click='handleRestart()') {{ data[result].button }}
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
</style>
