<template lang='pug'>
.leaderboard-page
    header
        img.mtm(src="img/ltm_logo_h.svg")
        .accents.left
            img(src="img/swirl-dots-heart.png")
        .accents.right
            img(src="img/hearts-dots.png")
    .modal
        .column
            .ltm-rank
                .rank &nbsp;
                span(v-for='el in top15') {{ el.rowNum }}
            .ltm-name
                .title name
                span(v-for='el in top15') {{ el.display_name }}
            .ltm-score
                .title score
                span(v-for='el in top15') {{ el.score }}
            .ltm-time
                .title time
                span(v-for='el in top15') {{ el.time }}
        .column
            .ltm-rank
                .rank &nbsp;
                span(v-for='el in top30') {{ el.rowNum }}
            .ltm-name
                .title name
                span(v-for='el in top30') {{ el.display_name }}
            .ltm-score
                .title score
                span(v-for='el in top30') {{ el.score }}
            .ltm-time
                .title time
                span(v-for='el in top30') {{ el.time }}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
  mounted() {
    this.$store.dispatch('getLeaderboard')
    this.$store.dispatch('testCSRF')
    setInterval(() => {
      this.$store.dispatch('getLeaderboard')
    }, 30000)
  },
    computed: {
        ...mapGetters({}),
        // ...mapState({ leaderboard: 'dummy' }),
        ...mapState(['leaderboard']),
        top15() { return this.leaderboard.slice(0, 15) },
        top30() { return this.leaderboard.slice(15, 30) }
    }
}
</script>

<style lang='sass' scoped>
.leaderboard-page
    @include x-font-bold
    display: flex
    justify-content: flex-start
    align-items: center
    flex-flow: column
    height: 100vh
    background: darken($mtm-white, 1%)
    header
        height: 20%
        img.mtm
            height: 100%
        .accents
            position: absolute
            z-index: 1
            &.left
                top: 2%
                left: 2%
            &.right
                bottom: 2%
                right: 2%
            img
                max-width: 275px
    .modal
        position: relative
        aspect-ratio: 16 / 9
        display: flex
        width: 80vw
        min-width: 1100px
        height: 75%
        background: transparentize($mtm-white, 0.025)
        border: 8px solid $mtm-primary
        border-left: 16px solid $mtm-primary
        border-right: 16px solid $mtm-primary
        border-radius: 80px
        padding: 0.5rem 1rem
        z-index: 1
        .column
            display: flex
            padding: 1rem 1rem

            .rank
                font-size: 2.65vh
                // text-transform: uppercase
                padding: 0.1rem 0.5rem
                font-weight: bold
                color: $mtm-dark
                background: none
            .title
                font-size: 2.65vh
                text-transform: uppercase
                padding: 0.1rem 0.5rem
                font-weight: bold
                color: $mtm-dark
                background: none
            &:nth-child(1)
                div
                    span:first-of-type
                            font-size: 2.65vh
                            text-transform: uppercase
                            color: white
                            border: 1px solid
                            padding-top: 1vh
                            background: $x-purple
                            margin-bottom: 0.5rem
                .ltm-rank
                    text-align: center
                    span:first-of-type
                            border-right: 2px
                            border-radius: 8px 0 0 8px
                            margin-right: -1px
                            // padding-left: 1rem
                .ltm-name
                    span:first-of-type
                            border-right: 1px
                            border-right: 1px
                            // border-radius: 8px 0 0 8px
                            // margin-left: -1rem
                            // padding-left: 1rem
                .ltm-score
                    text-align: center
                    span:first-of-type
                            border-right: none
                            border-left: none
                            // margin-left: -1rem
                            // padding-left: 1rem
                .ltm-time
                    text-align: right
                    span:first-of-type
                            border-left: none
                            border-radius: 0 8px 8px 0
                            margin-left: -1rem
                            width: calc(100% + 1rem)
                            padding-left: 0
            &:nth-child(2)
                border-left: 2px solid lighten($mtm-primary, 44%)
            div
                width: 100%
                span
                    display: block
                    position: relative
                    width: 100%
                    font-size: 2.2vh
                    font-weight: 500
                    padding: 0.3rem 0.5rem 0
                    border-bottom: 1px solid $mtm-gray
                    z-index: 2
                    color: $mtm-dark
            .ltm-rank
                    width: 3vw
                    span
                      color: #4e4e4e
            .ltm-name
                    width: 65%
            .ltm-score
                    width: 15%
            .ltm-time
                    text-align: right
                    width: 20%
        &:after
            content: 'Play to earn your spot on the leaderboard!'
            position: absolute
            display: flex
            justify-content: center
            align-items: center
            bottom: -6%
            width: 80%
            min-width: 900px
            height: 10%
            margin: 0 10%
            font-size: 3.2vh
            color: white
            letter-spacing: 3px
            text-transform: uppercase
            padding-top: 1vh
            background: $mtm-purple
            border-radius: 2rem
            z-index: 1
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
