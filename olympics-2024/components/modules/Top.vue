<template lang='pug'>
.top-module
    .timer(v-if='view === "soccer" && !summary')
        .bonus-wrap
            .score-wrap
                span#bonusScore {{ timeBonus }}
            .timer-wrap
                span Time Bonus
                .timer-bar-wrap
                    span#timer-bar
    .score.top(v-if='score > 0 && view === "soccer"')
        p {{ score }} 
        .throws(v-if='view === "soccer" && !summary')
            img.throw(v-for='icon in throws' src='soccer-icon.svg')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({}), ...mapState(['view', 'targets', 'score', 'throws', 'currentScore', 'currentBoard', 'summary', 'timeBonus']),
        link() { return 'https://renegadecommunications.com?utm_source=snowball-fight&utm_medium=game&utm_campaign=biggame' }
    },
    watch: {
        currentScore(val) {
            val.length && val.forEach((el) => {
                let num = this.currentBoard.includes(el) && new Array(this.targets[el.slice(1)][2]).fill(1)
                this.$store.commit('setRoundScore', this.currentBoard.includes(el) && this.targets[el.slice(1)][2])
                // console.log(this.currentBoard.includes(el) && this.targets[el.slice(1)][2])
                this.currentBoard.includes(el) && (
                    num.forEach((n, i) => {
                        setTimeout(() => {
                            this.$store.commit('setScore', n)
                        }, 50 * i + 1)
                    })
                )
            })

        }
    }
}
</script>

<style lang='sass' scoped>
.top-module
    position: absolute
    display: flex
    justify-content: space-between
    width: 100%
    padding: 2rem
    top: 4px
    text-align: left
    z-index: 1
    img.top
        &:nth-child(1)
            width: 96px
            height: 96px
            left: 3px
            top: 13px
            position: absolute
        &:nth-child(2)
            width: 100%
            max-width: 560px
            margin-top: -10px
    .bonus-wrap
        position: relative
        .score-wrap
            height: 100px
            width: 100px
            background: red
            border: 4px white solid
            border-radius: 100px
            display: flex
            align-items: center
            justify-content: center
            span#bonusScore
                font-size: 2em
                color: white
                margin-top: -6px
        .timer-wrap
            position: absolute
            top: 1rem
            left: 5rem
            display: flex
            flex-direction: column
            &>span
                margin-left: 1.5rem
                display: inline-block

                color: white
            .timer-label
                font-size: 1.2em
                color: white
            .timer-bar-wrap
                width: 250px
                height: 35px
                background: yellow
                border-radius: 10px
                border: white 4px solid
                z-index: -1
                display: flex
                overflow: hidden
                span#timer-bar
                    display: inline-block
                    height: 99%
                    width: 100%
                    background: blue
                    margin-top: 0%
    .score
        // position: absolute
        display: flex
        flex-flow: column
        justify-content: center
        align-items: center
        width: 25%
        max-width: 175px
        height: 100px
        border: 4px solid white
        background: rgb(0 0 0 / 35%)
        border-radius: 2px
        line-height: 1
        right: 2rem
        top: 1rem
        font-family: 'College Alt', sans-serif
        color: white
        font-size: 4.35rem
        font-weight: 400
        text-shadow: 4px -4px 0 rgb(0 0 0 / 0.15), 4px 4px 0 rgb(0 0 0 / 0.15), -4px 4px 0 rgb(0 0 0 / 0.15), -4px -4px 0 rgb(0 0 0 / 0.15)
        p
            position: absolute
        .throws
            display: flex
            justify-content: center
            align-items: center
            width: 175px
            height: 35px
            margin-top: 175px
            padding: 1.5rem 0
            border: 4px solid white
            background: rgb(0 0 0 / 35%)
            border-radius: 2px
            position: absolute
            .throw
                width: 32px
                position: relative
                // margin: 0.35rem
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .top-module
        img.top
            &:nth-child(1)
                top: 0
                left: -7px
        .score
            .throws
                width: 175px
                margin: 0
                left: -210px

</style>