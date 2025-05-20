<template lang='pug'>
.status-module.max-w-7xl(:class='{ freeze: freeze, tall: isRoundEnd }')
    span(v-if="isAttack")
        header
            h1.text-4xl {{ statusData.title }}
        section
            p(v-html="statusData.copy")
    span(v-else-if="isRoundEnd")
        header
            h1.text-4xl(v-if="isDraw" v-html="statusData.draw.title")
            h1.text-4xl(v-else-if="isWinner" v-html="statusData.win.title")
            h1.text-4xl(v-else v-html="statusData.lose.title")
        section
            p(v-if="isDraw" v-html="statusData.draw.copy")
            p(v-else-if="isWinner" v-html="statusData.win.copy")
            p(v-else v-html="statusData.lose.copy")
        footer.mt-2
            button(@click="handleNextRound").sm Next
    span(v-else)
        header
            h1.text-4xl(v-if="firstPlay") {{ data.first.title }}
            h1.text-4xl(v-else) {{ data.second.title }}
        section
            p(v-html="data.first.copy" v-if="firstPlay")
            p(v-html="data.second.copy" v-else)

</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'turnData', attackData: 'attackData', roundData: 'roundData' }), ...mapState(['freeze', 'round', 'roundResults', 'firstPlay', 'isAttack', 'isRoundEnd']),
        statusData() {
            return this.isAttack ? this.attackData : this.isRoundEnd ? this.roundData : this.data
        },
        isDraw() {
            return this.roundResults[this.round] === "draw" 
        },
        isWinner() {
            return this.roundResults[this.round] === "X" 
        },
    },
    mounted() {
        this.$store.commit('handleFreeze', { val: true, time: 5000 })
        this.$store.commit('handleAnimate', 'showStatus')
    },
    methods: {
        handleNextRound() {
            this.$store.commit('handleAnimate', 'hideStatus')
            this.$store.dispatch('audio/handleAudio', {mode: 'play', audioId: 'single_click'})
            setTimeout(() => {
                this.$store.commit('handleProgress')
            }, 2000);
        },
    }
}
</script>

<style lang='sass' scoped>
.status-module
    display: grid
    grid-template-rows: 0.5fr 2fr 1.25fr
    @include glowy-grad-bg
    width: 60%
    height: 40%
    max-height: 98%
    max-width: 800px
    border-bottom: 5px #f6f5fa solid
    border-radius: 20px
    position: absolute
    margin-top: 2vh
    z-index: 150
    &.tall
        height: 50%
        max-height: 98%

    header, section, footer
        @include flex-center
    header
        flex-flow: column
        padding-top: 1rem
        p
            font-weight: 400
            font-size: 2rem
            // text-transform: uppercase
            letter-spacing: 1px
            padding-top: 1rem
            color: $xm-primary
        h1
            @include x-font-bold
            padding-top: 0.75rem
            font-size: 2.35rem
            color: $xm-primary
        h4
            @include x-font-bold
            color: white
            font-size: 1.35rem
            // text-transform: uppercase
            opacity: 0.35
            padding: 0.3rem 1.5rem 0rem 1.5rem
            background: $xm-primary
            border-radius: 20px
    section
        flex-flow: column
        justify-content: space-around
        padding: 0.25rem 0.5rem
        max-width: 95%
        margin: 0 auto
        p
            flex-flow: column
            padding: 0.25rem 0.5rem
            max-width: 90%
            margin: 3% 5% 0
            font-weight: 400
            font-size: 1.75rem
            line-height: 1.5
            &.response-text
              font-size: 1.5rem
              line-height: 1.5
            &.result
                margin: 10px 10%
                @include x-font-bold
                color: $xm-primary
                text-style: italic
                line-height: 1
                font-size: 3rem
                padding-bottom: 1rem
                border-bottom: 3px solid $xm-primary
                // border-radius: 20px
                width: 60%
    footer
        flex-flow: row wrap
        align-items: flex-start
        margin-bottom: 1rem
        .option
            width: 50%
            height: 40%
            &:nth-child(odd)
                text-align: right
                padding-right: 15px
            &:nth-child(even)
                text-align: left
                padding-left: 15px
            button
                max-width: 80%
                height: 100%
                min-height: 50px
                transition: background 0.3s ease-in-out
                text-transform: none
                &:hover
                  transition: background 0.3s ease-in-out
                  background: linear-gradient(45deg, $xm-white 10%, $xm-gray 40%, $xm-gray 60%, $xm-white 98%)
                  // box-shadow: 0 0 19px #5a23b9
                  color: $xm-primary
        .next
            width: 80%
            align-self: flex-end
            padding-bottom: 20px
            button
                height: 80px
                max-width: 50%
        .dev
            position: absolute
            font-size: 1rem
            color: $x-green
            // text-transform: uppercase
            bottom: 2px
            width: 90%
            text-align: right

//

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .status-module
        grid-template-rows: 0.5fr 3fr 1.5fr
        header
            padding-top: 10px
        section
            max-width: 95%
            margin: 0 auto
            p
                max-width: 100%
                margin: 0
        footer
            padding-bottom: 20px
            .option
                width: 50%
                height: 40%
                padding-bottom: 5px
                &:nth-child(odd)
                    text-align: right
                    padding-right: 15px
                &:nth-child(even)
                    text-align: left
                    padding-left: 15px
                button
                    max-width: 88%
                    height: 65px
                    font-size: 1.5rem

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .status-module
        grid-template-rows: 3fr 1fr
        max-height: 97%
        width: 90%
        height: auto
        margin-top: 15vh
        section
            max-width: 95%
            margin: 0 auto
            p
                flex-flow: column
                padding: 0.5rem
                max-width: 100%
                margin: 0
        footer
            margin-bottom: 2rem
            .option
                width: 90%
                height: 90px
                margin-bottom: 0.75rem
                margin-left: -0.25rem
                &:nth-child(odd)
                    text-align: center
                    padding-right: 0
                &:nth-child(even)
                    text-align: center
                    padding-left: 0
                button
                    max-width:100%
                    font-size: 1.5rem
                    padding: 0.25rem
                    padding-top: 0.45rem
            .next
                width: 100%
                height: 90px
                align-self: flex-end
                padding-bottom: 20px
                button
                    max-width: 80%
                    line-height: 1
                    padding-bottom: 0.45rem
                    font-size: 2rem
</style>
