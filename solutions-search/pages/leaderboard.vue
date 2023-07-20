<template lang='pug'>
.leaderboard-page
    .modal
        header
            .logo
                h3 Comcast Business
                h1 Solutions Sleuth
            .title
                h1 Individual
                h1 Sketch-Model-Build Graphic Design
            //- .buttons
            //-     button.secondary button
            //-     button.secondary button
        section
            .row
                .column
                    .cb-rank
                        .rank &nbsp;
                        span(v-for='el in top15') {{ el.rowNum }}
                    .cb-name
                        .title name
                        span(v-for='el in top15') {{ el.display_name }}
                    .cb-score
                        .title &nbsp;
                        span(v-for='el in top15') &nbsp;
                    .cb-time
                        .title time
                        span(v-for='el in top15') {{ el.time }}
                .column
                    .cb-rank
                        .rank &nbsp;
                        span(v-for='el in top30') {{ el.rowNum }}
                    .cb-name
                        .title name
                        span(v-for='el in top30') {{ el.display_name }}
                    .cb-score
                        .title &nbsp;
                        span(v-for='el in top30') &nbsp;
                    .cb-time
                        .title time
                        span(v-for='el in top30') {{ el.time }}
        footer

</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    mounted() {
      console.log('jerky')
      this.$store.dispatch('getLeaderboard')
    },
    computed: {
        ...mapGetters({}), ...mapState({ leaderboard: 'leaderboard', boardScroll: 'boardScroll' }),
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
    methods: {},
}
</script>

<style lang='sass' scoped>
.leaderboard-page
    @include flex-center-absolute
    background: url(~static/img/bg-room-1-backdrop-2.jpg)
    background-size: cover
    .modal
        @include flex-center-absolute
        flex-flow: column
        width: 92%
        height: 92%
        padding: 0 2.5%
        border-radius: 3rem
        background: transparentize($cb-primary, 0.03 )
        z-index: 100
        header, section, footer
            @include flex-center
            font-family: montserrat, sans-serif
            font-size: 1.3rem
            line-height: 1.2
            height: 33.333%
            width: 100%
            color: $cb-white
            z-index: 100
        header
            justify-content: space-between
            padding: 1rem 2.5%
            .logo
                display: flex
                flex-flow: column
                align-items: flex-start
                justify-content: flex-end
                width: 35%
                height: 100%
                h3
                    font-family: XReg, sans-serif
                    font-size: 2.25rem
                    color: $cb-secondary
                    margin-bottom: -0.15rem
                h1
                    font-size: 2.25rem
                    font-weight: 700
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

            .buttons
                display: flex
                justify-content: flex-end
                width: 65%
                button
                    margin: 0 1rem
        section
            padding: 0 2.5%
            height: 77%
            .row
                position: relative
                display: flex
                width: 100%
                height: 100%
                background: transparentize($cb-white, 0.025)
                padding: 0.5rem 1rem
                z-index: 1
                .column
                    display: flex
                    width: 50%
                    justify-content: space-between
                    text-align: left
                    padding: 1rem 1rem
                    .rank
                        font-size: 2.75vh
                        // text-transform: uppercase
                        padding: 0.1rem 0.5rem
                        font-weight: bold
                        color: $mtm-dark
                        background: none
                    .title
                        font-size: 2.75vh
                        text-transform: uppercase
                        padding: 0.1rem 0.5rem
                        font-weight: bold
                        color: $mtm-dark
                        background: none
                    &:nth-child(1)
                        div
                            span:first-of-type, span:nth-of-type(2), span:nth-of-type(3)
                                    font-size: 2.75vh
                                    text-transform: uppercase
                                    color: white
                                    background: lighten($cb-primary, 30%)
                                    margin-bottom: 0.15rem
                            span:nth-of-type(2)
                                    background: lighten($cb-primary, 15%)
                            span:nth-of-type(3)
                                    background: $cb-primary
                        .cb-rank
                            text-align: center
                            span:first-of-type, span:nth-of-type(2), span:nth-of-type(3)
                                    border-radius: 8px 0 0 8px
                        .cb-name
                            span:first-of-type, span:nth-of-type(2), span:nth-of-type(3)
                                    border-right: 0
                        .cb-score
                            text-align: center
                            span:first-of-type, span:nth-of-type(2), span:nth-of-type(3)
                                    border-right: none
                                    border-left: none
                        .cb-time
                            text-align: right
                            span:first-of-type, span:nth-of-type(2), span:nth-of-type(3)
                                    border-left: none
                                    border-radius: 0 8px 8px 0
                                    margin-left: -1rem
                                    width: calc(100% + 1rem)
                                    padding-left: 0
                    &:nth-child(2)
                        border-left: 2px solid lighten($mtm-primary, 44%)
                        div div
                            margin-bottom: 1rem
                    div
                        width: 100%
                        span
                            display: block
                            position: relative
                            width: 100%
                            font-size: 2.5vh
                            font-weight: 500
                            padding: 0.25rem 0.5rem 0.15rem 0
                            border-bottom: 1px solid $mtm-gray
                            z-index: 2
                            color: $mtm-dark
                    .cb-rank
                            width: 3vw
                            span
                                olor: #4e4e4e
                    .cb-name
                            width: 65%
                    .cb-score
                            width: 15%
                    .cb-time
                            text-align: right
                            width: 20%
        footer
            height: 100px
</style>
