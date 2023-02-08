<template lang='pug'>
.leaderboard-page
    header
        img.pt-4.mtm(src="img/ltm_logo_h.svg")
        .accents.absolute.left
            img(src="img/swirl-dots-heart.png")
        .accents.absolute.right
            img(src="img/hearts-dots.png")
    .modal
        .column.desk
            div
                span name
                span(v-for='el in odd') {{ el.display_name }}
            div
                span score
                span(v-for='el in odd') {{ el.score }}
            div
                span time
                span(v-for='el in odd') {{ el.time }}
        .column.desk
            div
                span name
                span(v-for='el in even') {{ el.display_name }}
            div
                span score
                span(v-for='el in even') {{ el.score }}
            div
                span time
                span(v-for='el in even') {{ el.time }}
        .column.mob
            div
                span name
                span(v-for='el in leaderboard') {{ el.display_name }}
            div
                span score
                span(v-for='el in leaderboard') {{ el.score }}
            div
                span time
                span(v-for='el in leaderboard') {{ el.time }}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    mounted() { this.$store.dispatch('getLeaderboard') },
    computed: {
        ...mapGetters({}),
        ...mapState({ leaderboard: 'dummy' }),
        // ...mapState(['leaderboard']),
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
    flex-flow: column
    height: 98vh
    background: darken($mtm-white, 1%)
    header
        height: 150px
        img.mtm
            height: 100%
        .accents
            z-index: 1
            &.left
                top: 8%
                left: 12%
            &.right
                bottom: 10%
                right: 5%
            img
                max-width: 160px
    .modal
        display: flex
        width: 100%
        max-width: 90vw
        max-height: 90vh
        min-height: 350px
        background: transparentize($mtm-white, 0.025)
        border: 8px solid $mtm-primary
        border-left: 16px solid $mtm-primary
        border-right: 16px solid $mtm-primary
        border-radius: 80px
        padding: 2rem
        .column
            padding: 1rem
            div
                width: 100%
            span
                display: block
                width: 100%
            display: flex
        .mob
            display: none
        & > div
            width: 100%
            height: 100%
            display: flex
        div:nth-child(2)
            grid-area: auto
        div:nth-child(3)
            grid-area: auto
@media (max-width: 720px)
    .leaderboard-page
        .modal
            .desk
                display: none
            .mob 
                display: flex
</style>