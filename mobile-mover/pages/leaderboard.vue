<template lang='pug'>
.leaderboard-page(:class="{ 'portrait-layout': isPortrait, 'landscape-layout': !isPortrait }")
    header
      .mb-0.pl-10
        h1 Mobile<br>Challenger Game
        //img.mtm(src="img/mc-logo-leader.png")
        p.text-white Scan the QR code to play<br>today's mobile trivia game.
      .flex.pr-4(style="justify-content: end")
        img.qr-code(src="img/challenge-qr-code.svg")

    .modal(:class='{"items-center": !gameLive}')
        h1 Mobile Challenger Game Leaderboard
        .column(v-if='gameLive')
            .ltm-rank
                .rank #
                span(v-for='el in top23' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.rowNum }}
            .ltm-name
                .title name
                span(v-for='el in top23' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.display_name }}
            .ltm-score
                .title score
                span(v-for='el in top23' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.score }}
            .ltm-time
                .title time
                span(v-for='el in top23' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.time }}
        .column(class="w-1/2" v-if='gameLive')
            .ltm-rank
                .rank.xs-d-none #
                span(v-for='el in top46' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.rowNum }}
            .ltm-name
                .title.xs-d-none name
                span(v-for='el in top46' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.display_name }}
            .ltm-score
                .title.xs-d-none score
                span(v-for='el in top46' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.score }}
            .ltm-time
                .title.xs-d-none time
                span(v-for='el in top46' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.time }}
        p(v-else class="md:w-2/4 text-2xl lg:text-4xl mt-12 leading-normal text-white text-center mx-auto")
          Check back soon to see where you rank on the leaderboard!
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
      window.addEventListener('resize', this.handleOrientationChange)
      window.addEventListener('orientationchange', this.handleOrientationChange)
      setInterval(() => {
          this.$store.dispatch('getLeaderboard')
      }, 30000)
    },
    computed: {
        ...mapGetters({}),
        // ...mapState(['leaderboard']),
        // ...mapState({ leaderboard: 'dummy', boardScroll: 'boardScroll' }),
        ...mapState(['leaderboard', 'boardScroll', 'gameLive']),
        top23() { return this.leaderboard.slice(this.boardsLeft[0], this.boardsLeft[1]) },
        top46() { return this.leaderboard.slice(this.boardsRight[0], this.boardsRight[1]) },
        boardStart() {
            return this.boardIndex * this.boardDivider
        },
        boardsLeft() {
            return [this.boardIndex * this.boardDivider, parseInt(this.boardIndex * this.boardDivider + this.boardDivider)]
        },
        boardsRight() {
            return [(this.boardIndex + 1) * this.boardDivider, parseInt((this.boardIndex + 1) * this.boardDivider + this.boardDivider)]
        },
        boardLength() {
            return this.leaderboard.length / this.boardDivider
        },
        isPortrait() {
            return window.innerHeight > window.innerWidth
        }
    },

    data() {
        return {
            showLeader: false,
            boardIndex: 0,
            boardDivider: 23,
            // isPortrait: window.innerHeight > window.innerWidth
        }
  },
    methods: {
       handlePreview(event) {
          event.shiftKey ? this.$store.commit('handleGameLive', true) : null
        },
        handleOrientationChange() {
            this.isPortrait = window.innerHeight > window.innerWidth
        }
    },
    watch: {
        boardIndex() {
            if (this.boardIndex >= this.boardLength) {
                this.boardIndex = 0
            }
        },
        // boardLength() {
        //     // this.boardLength > 2 && this.$store.commit('startBoardScroll')
        // },
        boardScroll(val) {
            console.log('boardScroll' + val)
            val ? setInterval(() => {
                this.boardIndex++
            }, 7000) : null
        }
    },
    beforeDestroy() {
        window.removeEventListener('resize', this.handleOrientationChange)
        window.removeEventListener('orientationchange', this.handleOrientationChange)
    }
}
</script>

<style lang='sass' scoped>
.leaderboard-page
    @include x-font-bold
    display: flex
    justify-content: flex-start
    flex-direction: column
    height: 100%
    overflow: hidden

    background-image: url('~static/img/mobile-challenge-grad-vert.png')
    background-size: cover
    background-color: #3c19be
    // background-color: #e9e6f3
    header
        // background-color: #230954
        display: grid
        grid-template-columns: 2fr 1fr
        flex-direction: row
        justify-content: center
        align-items: center
        width: 100%
        height: 19vh
        h1
          @include x-font-bold-italic
          font-size: 5.5rem
          line-height: .85
          color: white
          margin-botom: 10px
        p
          font-size: 2rem
          line-height: 1.2
          padding-top: 14px
        // img
        //   max-width: 70%
        //   &.mtm
        //     margin-botom: 10px
        //   &.qr-code
        //     max-width: 90%
    &.portrait-layout
      header
        p
          padding-top: 14px

          &.qr-code
            max-width: 90%

        // Add landscape-specific styles
    &.landscape-layout
      header
        height: 23vh
        h1
          max-width: 40%
          padding: 2rem 0
        img.qr-code
            max-width: 35%
        p.text-white
            font-size: 1.25rem
            line-height: 1.2
            padding-top: 14px
    .modal
        position: relative
        display: flex
        height: 83vh
        width: 100vw
        background: none
        // border-radius: 80px
        z-index: 1
        background: rgba(black, .25)
        h1
          width: 100%
          position: absolute
          text-align: center
          color: white
        .column
            margin-top: 50px
            display: flex
            padding: 1rem 1rem
            // & > div
            width: 100%
            height: calc(100% - 50px)
            display: flex
            .rank
                font-size: 2vw
                // text-transform: uppercase
                padding: 0.1rem 0.5rem
                font-weight: bold
                color: white
                background: none
                border-bottom: 1px solid #ffffff69
            .title
                font-size: 2vw
                text-transform: uppercase
                padding: 0.1rem 0.5rem
                font-weight: bold
                color: white
                background: none
                border-bottom: 1px solid #ffffff69
            div
                span
                    line-height: 3.15vh
                    font-weight: 300
                span.rank-20
                    // font-size: 2vw
                    // line-height: 2.7vh
                    text-transform: uppercase
                    color: white
                    border-bottom: 1px solid
                    // background: $x-purple
                    // margin-bottom: 0.15rem
            .ltm-rank
                text-align: center
                width: 10%
                span
                  color: white
                // span.rank-20
                //     border-right: 2px
                //     border-radius: 12px 0 0 12px
                //     margin-right: -1px
            .ltm-name
                width: 50%
                color: white
                // span.rank-20
                //     border-right: 1px
            .ltm-score
                width: 25%
                color: white
                text-align: center
                font-size: 2vw
                // span.rank-20
                //     border-right: none
                //     border-left: none
            .ltm-time
                text-align: right
                width: 25%
                color: white
                text-align: right
                font-size: 2vw
                // span.rank-20
                //     border-left: none
                //     border-radius: 0 12px 12px 0
                //     margin-left: -1rem
                //     width: calc(100% + 1rem)
                //     padding-left: 0
                    // span.rank-1:first-of-type, span.rank-2:nth-of-type(2), span.rank-3:nth-of-type(3)
                    //         font-size: 2vw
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
                border-left: 2px solid lighten($xm-primary, 44%)
            div
                span
                    @include x-font
                    display: block
                    position: relative
                    width: 100%
                    font-size: 2vw
                    font-weight: 300
                    // padding: 0.45rem 0.5rem .1rem
                    border-bottom: 1px solid $xm-gray
                    z-index: 2
                    color: white

                    // color: $xm-dark

@media (max-width: 980px)
    .leaderboard-page
        header
          height: auto
          align-items: center
          margin-bottom: 2.5%
          img.mtm
            max-width: 90%
            padding: 2rem 0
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
