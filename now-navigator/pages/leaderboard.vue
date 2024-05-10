<template lang='pug'>
.leaderboard-page
  header.flex.justify-evenly.max-w-6xl.mb-12.w-full
    .title
      h2 The Xfinity 10G Network Presents
      h1 10G Spin
    .leader.bg-white.border-2.flex.items-center.justify-between.leader-highlight.p-4.rounded-2xl.fade-enter-active
      .flex.flex-col.items-start
        span.mt-3.text-1xl.leading-5 Name
        span.text-2xl(v-if="this.showLeader") {{ leader.display_name }}
      .flex.flex-col.items-center
        span.mt-3.text-1xl.leading-5 Score
        span.text-2xl(v-if="this.showLeader") {{ leader.score  }}
      .flex.flex-col.items-center
        span.mt-3.text-1xl.leading-5 Time
        span.text-2xl(v-if="this.showLeader") {{ leader.time  }}

  .modal
    .column
      .ltm-rank
        .rank &nbsp;
        span(v-for='el in top20') {{ el.rowNum }}
      .ltm-name
        .title name
        span(v-for='el in top20') {{ el.display_name }}
      .ltm-score
        .title score
        span(v-for='el in top20') {{ el.score }}
      .ltm-time
        .title time
        span(v-for='el in top20') {{ el.time }}
    .column
      .ltm-rank
        .rank &nbsp;
        span(v-for='el in top40') {{ el.rowNum }}
      .ltm-name
        .title name
        span(v-for='el in top40') {{ el.display_name }}
      .ltm-score
        .title score
        span(v-for='el in top40') {{ el.score }}
      .ltm-time
        .title time
        span(v-for='el in top40') {{ el.time }}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
  mounted() {
    this.$store.dispatch('getLeaderboard')
    setInterval(() => {
      this.$store.dispatch('getLeaderboard')
    }, 30000)

    setTimeout(() => {
      this.showLeader = true
    }, 1000);
  },
  computed: {
    ...mapGetters({}),
    // ...mapState({ leaderboard: 'dummy', boardScroll: 'boardScroll' }),
    ...mapState(['leaderboard', 'boardScroll']),

    top20() { return this.leaderboard.slice(this.boardsLeft[0], this.boardsLeft[1]) },
    top40() { return this.leaderboard.slice(this.boardsRight[0], this.boardsRight[1]) },
    leader() { return this.leaderboard.slice(0, 1)[0] },
    boardStart() {
      return this.boardIndex * 20
    },
    boardsLeft() {
      return [this.boardIndex * 20, parseInt(this.boardIndex * 20 + 20)]
    },
    boardsRight() {
      return [(this.boardIndex + 1) * 20, parseInt((this.boardIndex + 1) * 20 + 20)]
    },
    boardLength() {
      return this.leaderboard.length / 20
    },

  },

  data() {
    return {
      showLeader: false,
      boardIndex: 0,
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
    justify-content: flex-center
    align-items: center
    flex-flow: column
    height: 100vh
    background: url('~/static/img/10g_grad_Apr04.jpg')
    background-size: cover
    header
        height: 11%
        color: white
        .title
          display: flex
          flex-flow: column
          align-items: flex-start
        h1
            @mixin x-font-bold
            font-size: 6rem
            letter-spacing: -4px

        h2
            margin-top: 1rem
            font-size: 1.25rem
            font-weight: 400
            margin-bottom: -1.5rem
            text-align: center
        .leader
          width: 45%
          height: 68%
          margin-top: 5%
          background: $spin-primary
          border: 2px solid white
          color: white
          position: relative
          &:before
            content: "Current 10G Spin Leader"
            position: absolute
            width: 50%
            top: -30px
            left: 25%
            padding-top: 4px
            font-size: 1.9vh
            text-align: center
            color: white
            background: #5A23B9
            border: 2px solid white
            border-radius: 5px
            z-index: 1
    .modal
        position: relative
        aspect-ratio: 16 / 9
        display: flex
        width: 92vw
        min-width: 1100px
        height: 75%
        background: white
        border: 8px solid $spin-primary
        border-radius: 40px
        padding: 0.5rem 1rem
        z-index: 1
        .column
            display: flex
            padding: .2rem 1rem

            .rank
                font-size: 2.65vh
                // text-transform: uppercase
                padding: 0.1rem 0.5rem
                font-weight: bold
                color: $spin-dark
                background: none
            .title
                font-size: 2.65vh
                text-transform: uppercase
                padding: 0.1rem 0.5rem
                font-weight: bold
                color: $spin-dark
                background: none
            &:nth-child(1)
                .ltm-rank
                    text-align: center
                    span:first-of-type
                            border-right: 2px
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
                            margin-left: -1rem
                            width: calc(100% + 1rem)
                            padding-left: 0
            &:nth-child(2)
                border-left: 2px solid lighten($spin-primary, 44%)
            div
                width: 100%
                span
                    display: block
                    position: relative
                    width: 100%
                    font-size: 1.9vh
                    font-weight: 500
                    padding: 0.4rem 0.5rem 0
                    border-bottom: 1px solid $spin-gray
                    z-index: 2
                    color: $spin-dark
                    line-height: 1.4rem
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
            content: 'Play to earn your spot on the Wall of Fame'
            position: absolute
            display: flex
            justify-content: center
            align-items: center
            bottom: -8%
            width: 70%
            min-width: 900px
            height: 10%
            margin: 0 15%
            font-size: 3.5vh
            color: white
            // text-transform: uppercase
            padding-top: 1vh
            background: $spin-primary
            border-radius: 10px
            z-index: 1
        & > div
            width: 100%
            height: 100%
            display: flex
@media (max-width: 1080px)
    .leaderboard-page
        header
          height: auto
          flex-flow: column
          align-items: center
          margin-bottom: 2.5%
          .title
            align-items: center
          .leader
            width: 80%
            &:before
              width: 100%
              margin: 0
              left: 0
              top: -50px
        height: 100%
        .modal
          aspect-ratio: auto
          flex-flow: column
          width: 100%
          min-width: 90%
          width: 90%
          height: auto
          margin-bottom: 10%
          .column
            width: 100%
            .ltm-name
                width: 55%
            .ltm-score
                width: 25%
            &:nth-child(2)
              border: none
              .ltm-score
                text-align: center
              .title, .rank
                display: none
          &:after
            display: none //
            bottom: -5%
            width: 90%
            min-width: 90%
            height: 6%
            margin: 0 5%
            z-index: 2
          & > div
            width: 90%
</style>
