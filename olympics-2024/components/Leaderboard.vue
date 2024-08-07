<template lang="pug">
section
    .modal#leaderboard
        //- .column.board-grid.grid1(v-if='!mobile')
        //-     .ltm-rank
        //-         .title #
        //-         span(v-for='el in top15' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.rowNum }}
        //-     .ltm-medal
        //-         .title Medal
        //-         span(v-for='el in top15' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") 
        //-             img(:src="'/'+el.medal+'-medal.svg'")
        //-     .ltm-name
        //-         .title Name
        //-         span(v-for='el in top15' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.display_name }}
        //-     .ltm-correct
        //-         .title Correct
        //-         span(v-for='el in top15' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.correct }}
        //-     .ltm-score
        //-         .title Score
        //-         span(v-for='el in top15' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.score }}
        //- .column.board-grid.grid2(v-if='!mobile')
        //-     .ltm-rank
        //-         .title #
        //-         span(v-for='el in top30' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.rowNum }}
        //-     .ltm-medal
        //-         .title Medal
        //-         span(v-for='el in top30' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") 
        //-             img(:src="'/'+el.medal+'-medal.svg'")
        //-     .ltm-name
        //-         .title Name
        //-         span(v-for='el in top30' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.display_name }}
        //-     .ltm-correct
        //-         .title Correct
        //-         span(v-for='el in top30' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.correct }}
        //-     .ltm-score
        //-         .title Score
        //-         span(v-for='el in top30' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}") {{ el.score }}
        table.board-grid.mob-grid
            thead.ltm-header
                th.ltm-rank.title #
                th.ltm-medal.title Medal
                th.ltm-name.title Name
                th.ltm-correct.title # Correct
                th.ltm-correct.title Football
                th.ltm-correct.title Archery
                th.ltm-score.title Score
            tbody
                tr.ltm-row(v-for='el in all' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}")
                    td.ltm-rank 
                        span {{ el.rowNum }}
                    td.ltm-medal
                        img(:src="el.medal+'-medal.svg'")
                    td.ltm-name 
                        span {{ el.display_name }}
                    td.ltm-correct 
                        span {{ el.correct }}
                    td.ltm-score 
                        span {{ el.soccer }}
                    td.ltm-score 
                        span {{ el.archery }}
                    td.ltm-score 
                        span {{ el.score }}
                //- tr.ltm-row(v-for='el in all' :class="{'rank-20': (el.rowNum <= 20),'rank-1': (el.rowNum === 1), 'rank-2': (el.rowNum === 2), 'rank-3': (el.rowNum === 3)}")
                //-     td.ltm-rank 
                //-         span {{ el.rowNum }}
                //-     td.ltm-medal
                //-         img(:src="el.medal+'-medal.svg'")
                //-     td.ltm-name 
                //-         span {{ el.display_name }}
                //-     td.ltm-correct 
                //-         span {{ el.correct }}
                //-     td.ltm-score 
                //-         span {{ el.soccer }}
                //-     td.ltm-score 
                //-         span {{ el.archery }}
                //-     td.ltm-score 
                //-         span {{ el.score }}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import gsap from 'gsap'
export default {
    mounted() {
        this.handleMobile(980)
        gsap.set('.modal#leaderboard', { opacity: 0 })
        gsap.to('.modal#leaderboard', { duration: 1, delay: 1.5, opacity: 1, ease: 'power4.out' })

        this.$nextTick(() => {
            this.$store.dispatch('getLeaderboard')
            this.$store.commit('startBoardScroll')
        })
        setInterval(() => {
            this.$store.dispatch('getLeaderboard')
        }, 30000)
    },
    computed: {
        ...mapGetters({}),
        // ...mapState(['leaderboard']),
        // ...mapState({ leaderboard: 'dummy', boardScroll: 'boardScroll', gameLive: 'gameLive', mobile: 'mobile' }),
        ...mapState(['leaderboard', 'boardScroll', 'gameLive', 'mobile']),
        top15() {
            return this.leaderboard.slice(this.boardsLeft[0], this.boardsLeft[1])
        },
        top30() {
            return this.leaderboard.slice(this.boardsRight[0], this.boardsRight[1])
        },
        all() {
            return this.leaderboard
        },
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
        },
        leaderPage() {
            return location.pathname.indexOf('leaderboard') > 0 ? true : false
        },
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
        },
        handleLeader() {
            this.$store.commit('handleLeader')
        },
        goHome() {
            window.location = '/olympics-2024/game'
        },
        handleMobile(val) {
            // watch media query
            const mq = window.matchMedia(`(max-width: ${val}px)`)
            const mqMatch = (e) => this.$store.commit('handleMobile', e.matches)
            mqMatch(mq)
            mq.addEventListener('change', mqMatch)
        },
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
            val
                ? setInterval(() => {
                    this.boardIndex++
                }, 7000)
                : null
        },
        mobile(val) {
            if (val === false) {
                setInterval(() => {
                    this.$store.dispatch('getLeaderboard')
                }, 30000)
            }
        },
    },
}
</script>

<style lang="sass" scoped>
section
  @include flex-center-absolute
  @include x-font
  position: relative
  margin-top: 2dvh
  flex-wrap: wrap
  button
    flex-basis: 100%
    z-index: 10
    background: #0d62ff
    padding: 12px 24px 8px
    min-width: 100px
    font-size: 1.2rem
    height: initial
    border-radius: 5px
    color: white
    max-width: 80%
    &:hover
      background: #173061
  .modal
    overflow-y: scroll
    overflow-x: hidden
    &::before
        content: ''
        position: absolute
        background: radial-gradient(transparent 39%, #fffef50f 70%, transparent 41%)
        height: 170%
        width: 90%
        lefT: 70%
        top: -60%
        overflow: hidden
    position: relative
    aspect-ratio: 16 / 9
    display: flex
    width: 85dvw
    height: 84dvh
    background: transparentize(white, 0.15)
    border: 5px double #173061
    padding: 0.5rem 1rem
    z-index: 10
    .board-grid
        width: 100%
        background: $cb-dark
        thead
            background: white
            border-bottom: 1px solid hsla(0, 0%, 100%, .412)
            color: #414141
            font-weight: 700
            th
                &.medal
                    width: 3vw
        &.mob-grid
            overflow-y: scroll
            .ltm-name
                span
                    white-space: nowrap
            .rank
                font-size: 1.75vh
                // text-transform: uppercase
                padding: 0.1rem 0.5rem 0.87rem
                font-weight: bold
                color: #414141
                background: none
                border-bottom: 1px solid #ffffff69
                width: 3vw
            .title
                font-size: 2vh
                text-transform: uppercase
                padding: 0.71rem 0.5rem .05rem
                font-weight: bold
                color:  #414141
                background: none
                border-bottom: 1px solid #ffffff69
        // div
        //     span
        //         display: block
        //         line-height: 3.15vh
        //         width: 100%
        //         padding: 0.85vh 0.5vw 0.4vh
        //         font-weight: 300
        //         z-index: 2
        //         background: #173061
        //         color: white
        //         border: 1px solid white
        //         margin-bottom: .5dvh
        tbody
            vertical-align: top
            tr
                border-bottom: 1px solid $cb-white
                td
                    &.ltm-rank
                        text-align: center
                        width: 3vw
                        span
                            font-size: 1.65vh
                            border-right: 2px
                            // border-radius: 12px 0 0 12px
                            margin-right: -1px
                    &.ltm-medal
                        text-align: center
                        width: 3vw
                        img
                            max-width: 30px
                            margin: auto
                    &.ltm-name
                        span
                            font-size: 2vh
                            // border-right: 1px solid white
                    &.ltm-score
                        span
                            text-align: center
                            font-size: 2.3vh
                    &.ltm-correct
                        span
                            text-align: center
                            font-size: 2.3vh
                            // border-right: none
                            border-left: none
                    &:nth-child(3)
                        margin-left: 12px
                    // &.ltm-rank
                    // width: 3vw
                    span
                        color: white
                    &.ltm-name
                        // width: 55%
                        color: white
                    &.ltm-score
                        span
                            text-align: center
                            font-size: 2.3vh
                            font-weight: lighter
                            color: white
                    &.ltm-score::last-child
                        span
                            font-weight: bold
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
    .modal
        aspect-ratio: auto
        flex-flow: column
        width: 100%
        min-width: 100%
        height: 100%
        min-height: 88vh
        margin-bottom: 10%
        overflow-y: scroll
        .column.qr-code
            display: none
        .board-grid
            width: 100%
            padding: 0 0.5rem
            .xs-d-none
                display: none
        .board-grid.grid2:nth-child(3)
            margin-left: 0px
        // &:after
        //   display: none
        // & > div
        //   // width: 90%
</style>
