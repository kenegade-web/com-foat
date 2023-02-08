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
        ...mapState(['leaderboard']),
        odd() { return this.leaderboard.filter((_, i) => i % 2 === 0) },
        even() { return this.leaderboard.filter((_, i) => i % 2 !== 0) }
    }
}
</script>

<style lang='sass' scoped>
.leaderboard-page
    display: flex
    justify-content: center
    align-items: center
    flex-flow: column
    height: 100vh
    background: darken($mtm-white, 1%)
    header
        height: 150px
        margin-bottom: 0.5rem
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
        padding: 0.5rem 1rem
        .column
            display: flex
            padding: 1rem 1rem
            &:nth-child(1)
                span
                    &:nth-child(odd)
                        background: darken($mtm-white, 2%)
                    &:nth-child(1)
                        font-size: 1.25rem
                        font-weight: bold
                        color: $mtm-dark
                        background: none
            &:nth-child(2)
                span
                    &:nth-child(even)
                        background: darken($mtm-white, 2%)
                    &:nth-child(1)
                        font-size: 1.25rem
                        font-weight: bold
                        color: $mtm-dark
                        background: none
            &:nth-child(2)
                border-left: 2px solid lighten($mtm-primary, 44%)
            div
                width: 100%
                span
                    display: block
                    width: 100%
                    font-size: 1.05rem
                    font-weight: 500
                    color: $mtm-black
                    padding: 0.1rem 0.5rem
        .mob
            display: none
            span
                &:nth-child(odd)
                    background: darken($mtm-white, 2%)
                &:nth-child(1)
                    font-size: 1.25rem
                    font-weight: bold
                    color: $mtm-dark
                    background: none
        & > div
            width: 100%
            height: 100%
            display: flex
@media (max-width: 720px)
    .leaderboard-page
        .modal
            .desk
                display: none
            .mob 
                display: flex
</style>