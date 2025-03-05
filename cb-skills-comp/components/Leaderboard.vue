<template lang="pug">
section
    .modal#leaderboard
        h1 2025 Leaderboard
        .column.board-grid.grid1
            ModulesLeaderboardEntry(v-for='(entry, index) in all' :key='index' :rank='index' :medal='entry.medal' :name='entry.display_name' :correct='entry.correct' :football='entry.soccer' :archery='entry.archery' :basketball='entry.basketball' :score='entry.score')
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
        top1() {
            return this.leaderboard.slice(0, 1) 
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
            window.location = '/cb-skills-comp/game'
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
            ///disable scrolling leaderboard
            // val
            //     ? setInterval(() => {
            //         this.boardIndex++
            //     }, 7000)
            //     : null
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
  h1
    @include x-font-bold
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
    // overflow-y: scroll
    // overflow-x: hidden
    overflow: hidden
    &::before
        content: ''
        position: absolute
        background: radial-gradient(transparent 39%, #fffef50f 70%, transparent 41%)
        height: 170%
        width: 90%
        right: 50%
        top: -60%
        overflow: hidden
    position: relative
    aspect-ratio: 16 / 9
    width: 85dvw
    height: 84dvh
    background: transparentize(white, 0.15)
    border: 5px double #173061
    padding: 0.5rem 1rem 4rem
    z-index: 10
    .board-grid
        width: 100%
        height: 100%
        background: $cb-dark
        overflow-y: scroll
        overflow-x: hidden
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
        // display: flex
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
