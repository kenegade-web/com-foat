<template lang='pug'>
.leaderboard-page
    .modal 
        div top
        .column
            div
                span name
                span(v-for='el in odd') {{ el.display_name }}
            div
                span score
                span(v-for='el in odd') {{ el.score }}
            div
                span time
                span(v-for='el in odd') {{ el.time }}
        .column
            div
                span name
                span(v-for='el in even') {{ el.display_name }}
            div
                span score
                span(v-for='el in even') {{ el.score }}
            div
                span time
                span(v-for='el in even') {{ el.time }}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    mounted() { this.$store.dispatch('getLeaderboard') },
    computed: {
        ...mapGetters({}), ...mapState(['leaderboard']),
        odd() { return this.leaderboard.filter((el, i) => i % 2 === 0) },
        even() { return this.leaderboard.filter((el, i) => i % 2 !== 0) }
    }
}
</script>

<style lang='sass' scoped>
.leaderboard-page
    display: flex
    justify-content: center
    align-items: center
    height: 98vh
    background: $mtm-white
    .modal
        display: grid
        grid-template-columns: 1fr 1fr
        grid-template-rows: 1fr 1fr 1fr 1fr
        height: 100%
        width: 100%
        max-width: 90vw
        max-height: 90vh
        .column
            height: auto
            padding: 1rem
            div
                width: 100%
                height: auto
            span
                display: block
                width: 100%
            
            display: flex
        & > div
            width: 100%
            height: 100%
            display: flex
            border: 2px solid tomato
        div:nth-child(1)
            grid-area: 1 / 1 / 2 / 3
        div:nth-child(2)
            grid-area: 2 / 1 / auto / 2
        div:nth-child(3)
            grid-area: 2 / 2 / auto / 3
@media (max-width: 720px)
    .leaderboard-page
        .modal
            grid-template-columns: 1fr
            div:nth-child(1)
                grid-area: 1 / 1 / 2 / 3
            div:nth-child(2)
                grid-area: 2 / 1 / 3 / 2
            div:nth-child(3)
                grid-area: 3 / 1 / 4 / 3
</style>