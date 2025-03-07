<template lang="pug">
section
    .modal#leaderboard
        h1 CB Skills Challenge Leaderboard
        p(v-if="mobile") Congratulations to all our players. Comcast Business helps keep your business on the green!
        .boards
            .column.qr-code
                p(v-if="!mobile") Congratulations to all our players. Comcast Business helps keep your business on the green!
                img(src="qr-code.svg")
                p Play to earn your spot on the leaderboard.
            .column.board-grid.grid1(v-if='!mobile')
                ModulesLeaderboardEntry(v-for='(entry, index) in top15' :key='index' :rank='entry.rowNum' :name='entry.display_name' :distance='entry.distance')
            .column.board-grid.grid2(v-if='!mobile')
                ModulesLeaderboardEntry(v-for='(entry, index) in top30' :key='index' :rank='entry.rowNum' :name='entry.display_name' :distance='entry.distance')
            .column.board-grid.mob-grid(v-if='mobile')
                ModulesLeaderboardEntry(v-for='(entry, index) in all' :key='index' :rank='entry.rowNum' :name='entry.display_name' :distance='entry.distance')
            //-     ModulesLeaderboardEntry(v-for='(entry, index) in top45' :key='index' :rank='entry.rowNum' :name='entry.display_name' :distance='entry.distance')
        footer
           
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
            return this.leaderboard.slice(this.boardsCenter[0], this.boardsCenter[1])
        },
        top45() {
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
        boardsCenter() {
            return [(this.boardIndex + 1) * 15, parseInt((this.boardIndex + 1) * 15 + 15)]
        },
        boardsRight() {
            return [(this.boardIndex + 2) * 15, parseInt((this.boardIndex + 2) * 15 + 15)]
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
            val
                ? setInterval(() => {
                    this.boardIndex++
                }, 7000)
                : null
        },
        mobile(val) {
            if (val === true) {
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
    @include flex-center
    @include x-font
    position: relative
    margin-top: initial
    flex-wrap: wrap
    .modal
        // overflow-x: hidden
        border-radius: 7px
        display: flex
        flex-flow: column
        aspect-ratio: 16 / 9
        width: 95vw
        max-height: 85vh
        // height: 84dvh
        // background: url(~static/cb_radial_gradient.svg)
        background: none
        border: 2px solid $cb-white
        padding: 0.5rem 1rem 
        z-index: 10
        backdrop-filter: blur(10px) saturate(0.5) brightness(.5) hue-rotate(15deg)
    h1
        color: $cb-white
        font-size: 2rem
        margin: 0rem auto 1rem
    .boards
        display: flex
        // height: 90%
        overflow: hidden
        overflow-y: auto
        .column
            width: 66%
            padding: 0 1rem
            &.qr-code
                width: 30vw
                padding: 2vw
                display: flex
                flex-flow: column
                align-items: center
                justify-content: flex-start
                img
                    max-width: 10vw
                    // position: fixed
                    margin-top: 4rem
                p
                    // position: fixed
                    width: 15vw
                    margin-top: 0vh
                    font-size: 1.3rem
                    // font-weight: 500
                    line-height: 1.3
                    color: $cb-white
                    &:last-child
                        margin-top: 1rem

    .board-grid
        width: 100%
    & > div
        width: 100%
        // display: flex
@media (max-width: 980px)
    .modal
        aspect-ratio: auto
        flex-flow: column
        width: 90%
        // min-width: 100%
        height: 100%
        min-height: 88vh
        margin-bottom: 10%
        color: $cb-white
        h1
            font-size: 1.7rem
            font-weight: 600
            line-height: 1.15
            margin:  1rem 0 .5rem
        p
            font-size: 1.2rem
            font-weight: 400
            border-bottom: 1px solid $cb-white
            padding-bottom: 1rem
            margin-bottom: 1rem
            width: 90%
        .boards
            display: block
            // height: 90%
            .column
                width: 66%
                padding: 0 1rem
                &.qr-code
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
