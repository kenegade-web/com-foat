<template lang='pug'>
.leaderboard-page
    .modal
        header
            span(@click='handleExit')
                h3 Comcast Business
                h2 <strong>Solutions Explorer:</strong> Escape Room
        .buttons.flex.mb-4(class="w-3/4")
            button.secondary(@click="setLeaderVersion('singleResults')" :class="{'active': leaderVersion == 'singleResults'}") Individuals
            button.secondary(@click="setLeaderVersion('groupResults')" :class="{'active': leaderVersion == 'groupResults'}") Teams
        .title.font-medium.mb-3.text-white.text-center
            h1.text-3xl {{leaderVersion == 'singleResults' ? 'Individual': 'Teams'}} Leaderboard
            p(class="w-3/4 mx-auto") For sorting purposes, times are displayed in minutes, seconds and milliseconds. To sort a column, click the location name. Click the "Combined Time" header to see the fastest single-session combined times.
        section
            .row
                .column
                    .cb-rank
                        .rank &nbsp;
                        span(v-for='(el, index) in this.filterData' :key="index") {{ index+1 }}
                    .cb-name(v-if="leaderVersion == 'singleResults'")
                        .title Player Name
                        span(v-for='el in this.filterData') {{ el.display_name }}
                    .cb-name(v-else)
                        .title Team Name
                        span(v-for='el in this.filterData') {{ el.team_name }}
                    .cb-time
                        .title(@click="sortLeaderboard('time_1_raw')" :class="{'active': sortMetric == 'time_1_raw'}") Next-Day Designs<br><small>(MM:SS:MS)</small><br>
                        span(v-for='el in this.filterData') {{ el.time_1 != null ? el.time_1 : '--' }}
                    .cb-time
                        .title(@click="sortLeaderboard('time_2_raw')" :class="{'active': sortMetric == 'time_2_raw'}") Universal Resorts International<br><small>(MM:SS:MS)</small>
                        span(v-for='el in this.filterData') {{ el.time_2 != null ? el.time_2 : '--' }}
                    .cb-time
                        .title(@click="sortLeaderboard('time_3_raw')" :class="{'active': sortMetric == 'time_3_raw'}") Single Session Combined Time<br><small>(MM:SS:MS)</small>
                        span(v-for='el in this.filterData') {{ el.time_3 != null ? el.time_3 : '--'}}
        footer

</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    beforeMount() {
        this.$store.dispatch('getLeaderboard')
    },
    mounted() {
        const isTeam = sessionStorage.getItem('team')
        console.log(isTeam)
        isTeam == 'true' ? this.setLeaderVersion('groupResults') : this.setLeaderVersion('singleResults')
        this.leaderVersion && this.sortLeaderboard('time_3_raw')
    },
    data() {
        return {
            showLeader: false,
            boardIndex: 0,
            sortedLeaderboard: []
        }
    },
    computed: {
        ...mapGetters({}), ...mapState(['leaderboard', 'boardScroll', 'leaderVersion', 'sortMetric']),
        // ...mapGetters({}), ...mapState({ leaderboard: 'dummy', boardScroll: 'boardScroll', leaderVersion: 'leaderVersion', sortMetric: 'sortMetric' }),
        // top15() {
        //   return this.leaderboard[this.leaderVersion] ? this.leaderboard[this.leaderVersion].slice(this.boardsLeft[0], this.boardsLeft[1]) : []
        // },
        // top30() {
        //   return this.leaderboard[this.leaderVersion] ? this.leaderboard[this.leaderVersion].slice(this.boardsRight[0], this.boardsRight[1]) : []
        // },
        leaderboardData() {
            return this.leaderboard[this.leaderVersion] ? this.leaderboard[this.leaderVersion] : []
        },
        boardLength() {
            return this.leaderboard[this.leaderVersion] ? this.leaderboard[this.leaderVersion].length / 15 : .5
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
        filterData() {
            return this.leaderboardData.filter((n) => (n.time_1 + n.time_2 + n.time_3))
            // this.leaderboardData.filter((n) => n.time_1 && n.time_2 && n.time_3_raw && n.time_3_raw < 600000).sort((a, b) => a.time_3_raw - b.time_3_raw)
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
    },
    methods: {
        setLeaderVersion(val) {
            this.$store.commit('setLeaderVersion', val)
        },
        sortLeaderboard(val) {
            let payload = {
                'leaderboardData': this.leaderboardData,
                'sortMetric': val
            }
            this.$store.commit('sortLeaderboard', payload)
            // console.log('leader'+ leaderData)
            // this.sortedLeaderboard = leaderData.sort((a, b) => { return b.time_1_raw - a.time_1_raw})
        },
        handleExit() {
            window.open(window.location.href.replace('leaderboard/', ''), '_self')
        }
    },
}
</script>

<style lang='sass' scoped>
.leaderboard-page
    @include flex-center-absolute
    background: url(~static/img/bg-room-1-backdrop-3.jpg)
    background-size: cover
    .exit-icon
        position: fixed
        top: 1vw
        left: 1vw
        z-index: 100
        rotate: 180deg
        background: color.scale($cb-primary, $alpha: -7%)
        // background: transparentize($cb-primary, 0.7)
        border-radius: 8px
        cursor: pointer
        opacity: 1
        transition: opacity 0.35s ease
        &:hover
            opacity: 0.78
        path
            fill: $cb-white
    .modal
        @include flex-center-absolute
        flex-flow: column
        width: 92%
        height: 92%
        padding: 0 2.5%
        border-radius: 3rem
        background: url('~static/img/frame.png') color.scale($cb-primary, $alpha: -.02%) no-repeat
        border: 2px solid #d6d6d6
        box-shadow: 0 0 30px
        background-size: cover
        z-index: 100
        header, section, footer
            @include flex-center
            font-family: montserrat, sans-serif
            font-size: 1.3rem
            line-height: 1.2
            height: 20.333%
            width: 100%
            color: $cb-white
            z-index: 100
        header
            justify-content: space-between
            padding: 1rem 2.5%
            h3
                font-family: XReg, sans-serif
                line-height: 1
                font-size: 2.2rem
                color: $cb-secondary
            h2, h1
                font-size: 2.2rem
                line-height: 1.05
                font-weight: 600
            h2
                strong
                    font-weight: 500
            span
                text-align: left
                cursor: pointer
                opacity: 1
                transition: opacity 0.35s ease
                &:hover
                    opacity: 0.78
            .title
                display: flex
                flex-flow: column
                align-items: flex-end
                justify-content: flex-end
                text-align: left
                width: 65%
                height: 100%
                h1
                    padding-bottom: 0.25rem
                    &:first-child
                        text-transform: uppercase
                        font-weight: 600
                span
                    padding: 0 0.25rem

        button
            justify-content: space-around
            width: 40%
            &.active
              background: white
            // button
            //     margin: 0 1rem
        section
            padding: 0 2.5%
            height: 77%
            .row
                position: relative
                display: flex
                width: 100%
                height: 100%
                background: color.scale($cb-white, $alpha: -.07%)
                padding: 0.5rem 1rem
                overflow-y: scroll
                max-height: 55vh
                z-index: 1
                .column
                    display: flex
                    width: 100%
                    justify-content: space-between
                    text-align: left
                    padding: 1rem 1rem
                    .rank, .title
                        font-size: max(.5vw, 14px)
                        text-transform: uppercase
                        font-weight: bold
                        color: $mtm-dark
                        background: none
                        min-height: 52px
                    .cb-time
                      .title
                        cursor: pointer
                        text-align: center
                        font-weight: 500
                        &.active
                          font-weight: bold
                      span
                        text-align: center
                      &:nth-child(4)
                        width: 30%
                      &:nth-child(5)
                        width: 20%
                    div
                        width: 100%
                        span
                            display: block
                            position: relative
                            width: 100%
                            font-size: 1.75vh
                            font-weight: 500
                            padding: 0.35rem 0.5rem 0.25rem 0
                            border-bottom: 1px solid $mtm-gray
                            z-index: 2
                            color: $mtm-dark
                    .cb-rank
                            width: 5%
                            text-align: center
                            span
                                color: #4e4e4e
                    .cb-name
                          width: 33%
                          span
                              padding-left: 10px
                          .title
                            padding-left:10px
                    .cb-time
                            text-align: right
                            width: 25%
        footer
            height: 100px

</style>
