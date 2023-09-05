<template lang='pug'>
.leaderboard-page
    header
        img.mtm(src="img/mm-logo-h.svg" @click='handlePreview')
        .accents.left
            img(src="img/swirl-dots-heart.png")
        .accents.right
            img(src="img/hearts-dots.png")
    .modal(:class='{"items-center": !gameLive}')
        .column(class="qr-code w-1/6 max-w-xs flex-col justify-center" v-if='gameLive')
            p(class="-mt-36 mb-12 text-3xl text-center text-white") Scan this code to play the game.
            img.mtm(src="img/qr-code-yammer.svg")
        .column(class="w-2/5" v-if='gameLive')
            .ltm-rank
                .rank #
                span(v-for='el in top15' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.rowNum }}
            .ltm-name
                .title name
                span(v-for='el in top15' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.display_name }}
            .ltm-score
                .title score
                span(v-for='el in top15' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.score }}
            .ltm-time
                .title time
                span(v-for='el in top15' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.time }}
        .column(class="w-2/5" v-if='gameLive')
            .ltm-rank
                .rank.xs-d-none #
                span(v-for='el in top30' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.rowNum }}
            .ltm-name
                .title.xs-d-none name
                span(v-for='el in top30' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.display_name }}
            .ltm-score
                .title.xs-d-none score
                span(v-for='el in top30' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.score }}
            .ltm-time
                .title.xs-d-none time
                span(v-for='el in top30' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.time }}
        p(v-else class="md:w-2/4 text-2xl lg:text-4xl mt-12 leading-normal text-white text-center mx-auto") Check back on September 14th to see where you rank on the leaderboard!
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
  mounted() {
      this.$store.commit('handleEventId')
      this.$nextTick(() => {
        this.$store.dispatch('getLeaderboard')
        this.$store.commit('startBoardScroll')
      })
        //this.$store.dispatch('getLeaderboard')
        setInterval(() => {
            this.$store.dispatch('getLeaderboard')
        }, 30000)
    },
    computed: {
        ...mapGetters({}),
        // ...mapState(['leaderboard']),
        // ...mapState({ leaderboard: 'dummy', boardScroll: 'boardScroll' }),
        ...mapState(['leaderboard', 'boardScroll', 'gameLive']),
        top15() { return this.leaderboard.slice(this.boardsLeft[0], this.boardsLeft[1]) },
        top30() { return this.leaderboard.slice(this.boardsRight[0], this.boardsRight[1]) },
        boardStart() {
            return this.boardIndex * 15
        },
        boardsLeft() {
            return [this.boardIndex * 15, parseInt(this.boardIndex * 15 + 15)]
        },
        boardsRight() {
            return [(this.boardIndex + 1) * 15, parseInt((this.boardIndex + 1) * 15 + 15)]
        },
        boardLength() {
            return this.leaderboard.length / 15
        }
    },

    data() {
        return {
            showLeader: false,
            boardIndex: 0,
        }
  },
    methods: {
       handlePreview(event) {
          event.shiftKey ? this.$store.commit('handleGameLive', true) : null
        }
    },
    watch: {
        boardIndex() {
            if (this.boardIndex >= this.boardLength) {
                this.boardIndex = 0
            }
        },
        boardLength() {
            this.boardLength > 2 && this.$store.commit('startBoardScroll')
        },
        boardScroll(val) {
            console.log('boardScroll' + val)
            val ? setInterval(() => {
                this.boardIndex++
            }, 7000) : null
        }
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
    background-image: url('~static/img/mm-gradient.png')
    background-size: cover
    background-color: #230954
    // background-color: #e9e6f3
    header
        height: 15%
        width: 100%
        background-color: #230954
        img.mtm
            height: 98%
            padding: 1rem 0
            margin: 0 auto
        .accents
            display: none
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
        width: 90vw
        min-width: 1100px
        height: 75%
        background: none
        // background: transparentize($mtm-white, 0.025)
        // border: 8px solid $mtm-primary
        // border-left: 16px solid $mtm-primary
        // border-right: 16px solid $mtm-primary
        border-radius: 80px
        padding: 0.5rem 1rem
        z-index: 1
        .column
            display: flex
            padding: 1rem 1rem
            &.qr-code
                max-width: 280px
                padding-left: 30px
                padding-right: 30px
            .rank
                font-size: 2.65vh
                // text-transform: uppercase
                padding: 0.1rem 0.5rem
                font-weight: bold
                color: white
                background: none
                border-bottom: 1px solid #ffffff69
            .title
                font-size: 2.65vh
                text-transform: uppercase
                padding: 0.1rem 0.5rem
                font-weight: bold
                color: white
                background: none
                border-bottom: 1px solid #ffffff69
            div
                span
                    line-height: 3.15vh
                span.rank-20
                    font-size: 2.3vh
                    line-height: 2.7vh
                    text-transform: uppercase
                    color: white
                    border: 1px solid
                    background: $x-purple
                    margin-bottom: 0.15rem
            .ltm-rank
                text-align: center
                span.rank-20
                    border-right: 2px
                    border-radius: 12px 0 0 12px
                    margin-right: -1px
            .ltm-name
                span.rank-20
                    border-right: 1px
            .ltm-score
                text-align: center
                font-size: 2.3vh
                span.rank-20
                    border-right: none
                    border-left: none
            .ltm-time
                text-align: right
                font-size: 2.3vh
                span.rank-20
                    border-left: none
                    border-radius: 0 12px 12px 0
                    margin-left: -1rem
                    width: calc(100% + 1rem)
                    padding-left: 0
                    // span.rank-1:first-of-type, span.rank-2:nth-of-type(2), span.rank-3:nth-of-type(3)
                    //         font-size: 2.3vh
                    //         text-transform: uppercase
                    //         color: white
                    //         border: 1px solid
                    //         background: $x-purple
                    //         margin-bottom: 0.15rem
                    // span.rank-2:nth-of-type(2)
                    //         background: darken(desaturate($x-purple, 40%), 15%)
                    // span.rank-3:nth-of-type(3)
                    //         background: darken(desaturate($x-purple, 40%), 30%)
            &:nth-child(3)
                border-left: 2px solid lighten($mtm-primary, 44%)
            div
                width: 100%
                span
                    display: block
                    position: relative
                    width: 100%
                    font-size: 2.2vh
                    font-weight: 500
                    padding: 0.45rem 0.5rem .1rem
                    border-bottom: 1px solid $mtm-gray
                    z-index: 2
                    color: white
                    // color: $mtm-dark
            .ltm-rank
                    width: 3vw
                    span
                      color: white
            .ltm-name
                    width: 55%
                    color: white
            .ltm-score
                    width: 25%
                    color: white
            .ltm-time
                    text-align: right
                    width: 20%
                    color: white
        &:after
            // content: 'Play to earn your spot on the leaderboard.'
            position: fixed
            display: flex
            justify-content: center
            align-items: center
            bottom: 0
            left: 0
            width: 100%
            height: 10%
            font-size: 3.2vh
            color: white
            letter-spacing: 3px
            text-transform: uppercase
            background: #230954
            z-index: 2
        & > div
            width: 100%
            height: 100%
            display: flex
@media (max-width: 980px)
    .leaderboard-page
        header
          height: auto
          flex-flow: column
          align-items: center
          margin-bottom: 2.5%
          img.mtm
            max-width: 90%
            padding: 2rem 0
        height: 100%
        .modal
          aspect-ratio: auto
          flex-flow: column
          width: 100%
          min-width: 100%
          height: 100%
          min-height: 100vh
          margin-bottom: 10%
          .column
            width: 100%
            padding: 0 0.5rem
            &.qr-code
              display: none
            .ltm-rank
                width: 10%
            .ltm-name
                width: 45%
                overflow: hidden
                white-space: nowrap
            .ltm-score
                width: 20%
            .ltm-time
                width: 25%
            &:nth-child(3)
              border: none
              .ltm-score
                text-align: center
              .title, .rank
                // display: none
            .xs-d-none
                display: none

          &:after
            display: none
          & > div
            width: 90%



</style>
