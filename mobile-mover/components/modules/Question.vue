<template lang='pug'>
.question-module.max-w-7xl(:class='{ freeze }')
    header
        h1.mt-4.mb-0 {{ category }}
    section
        p(v-if='!response') {{ data.text }}
        p.result(v-if='response') {{ correct.includes(question) ? this.correctHeader : this.incorrectHeader  }}
        p.response-text(v-if='response') {{ data.response }}
    footer
        .next(v-if='response')
            button(@click='handleView').primary next
        .option(v-else v-for='option, i in options')
            button(@click='handleAnswer' :data-choice="option" :data-option='i + 1' v-html="option").primary
        //- .dev(v-html="data.options[data.correct]")

</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'questionData', category: 'category'}), ...mapState(['response', 'question', 'correct', 'freeze', 'responseHeaderData']),
        questionCategory() { return this.category },
        options() { return this.data.options.slice(1) },
        categoryBG() {
            const categoryColors = {
                'Xfinity Mobile Plan': '#683eff',
                'Hotspots & Data': '#1f69ff',
                'Competition': '#00bb5d',
                'True or False': '#f60054',
                'XM Add-Ons': '#ffc21c'
            }
            return categoryColors[this.category] || null
        },
        correctHeader() {
            return this.responseHeaderData.correct[Math.floor(Math.random() * this.responseHeaderData.correct.length)]
        },
        incorrectHeader() {
            return this.responseHeaderData.incorrect[Math.floor(Math.random() * this.responseHeaderData.incorrect.length)]
        }
  },
    mounted() {
        // this.$store.commit('handleFreeze', { val: false, time: 0 })
        this.$store.commit('handleAnimate', 'question')


    },
    methods: {
        handleAnswer(event) {

          +event.target.dataset.option === this.data.correct
            ? (
              event.currentTarget.classList.add('correct'),
              this.$store.commit('handleAnswer', { val: true, choice: event.target.dataset.choice }),
                this.$store.dispatch("audio/handleAudio", { mode: "play", audioId: "correct" })
              )
            : (
              event.currentTarget.classList.add('incorrect'),
                this.$store.commit('handleAnswer', { val: false, choice: event.target.dataset.choice }),
                this.$store.dispatch("audio/handleAudio", { mode: "play", audioId: "incorrect" })
              )
          this.$store.commit('handleFreeze', { val: true, time: 2500 })
          this.$store.commit('handleTimer')
          setTimeout(() => this.$store.commit('handleResponse', true), 2000)
        },
        handleView() {
            this.$store.commit('handleAnimate', 'space')
            setTimeout(() => {
                this.$store.commit('handleView')
                this.$store.commit('handleProgress')
            }, 1000)
            this.$store.commit('handleFreeze', { val: true, time: 2500 })

        },
    },
}
</script>

<style lang='sass' scoped>
.question-module
    display: grid
    grid-template-rows: 0.5fr 2fr 1.25fr
    @include glowy-grad-bg
    width: 96%
    height: 100%
    max-height: 85%
    border-bottom: 5px #f6f5fa solid
    border-radius: 20px
    position: absolute
    z-index: 99
    margin-top: 2vh

    header, section, footer
        @include flex-center
    header
        flex-flow: column
        p
            font-weight: 400
            font-size: 2.35rem
            // text-transform: uppercase
            letter-spacing: 1px
            padding-top: 1rem
            color: $xm-primary
        h1
            @include x-font
            padding-top: 0.75rem
            font-size: 2rem
            color: $xm-black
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
        max-width: 80%
        margin: 0 10%
        p
            flex-flow: column
            padding: 0.25rem 0.5rem
            max-width: 80%
            margin: 3% 10% 0
            font-weight: 400
            font-size: 2rem
            line-height: 1.5
            &.response-text
              font-size: 1.75rem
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
                min-height: 85px
                text-transform: none
                padding: 0 .25rem
                font-weight: 400
                &:hover
                  transition: background 0.3s ease-in-out
                  background: linear-gradient(45deg, $xm-white 10%, $xm-gray 40%, $xm-gray 60%, $xm-white 98%)
                  // box-shadow: 0 0 19px #5a23b9
                  color: $xm-primary
        .next
            width: 50%
            align-self: flex-end
            padding-bottom: 20px
            button
                height: 75px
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

@media only screen and (min-device-width: 320px) and (max-device-width: 1024px) and (orientation: landscape)
    .question-module
        grid-template-rows: 0.5fr 3fr 1.5fr
        margin-top: 0
        header
            h1
              margin-top: 0
              font-size: 1.25rem
        section
            max-width: 95%
            margin: 0 auto
            p
                max-width: 100%
                margin: 0
                font-size: 1.5rem
                &.result
                  width: 40%
                  font-size: 2.5rem

                &.response-text
                  font-size: 1.4rem
                  line-height: 1.5
        footer
            .option
                width: 50%
                padding-bottom: 5px
                &:nth-child(odd)
                    text-align: right
                    padding-right: 15px
                &:nth-child(even)
                    text-align: left
                    padding-left: 15px
                button
                    max-width: 88%
                    min-height: 65px
                    font-size: 1rem
                    &:hover
                      color: $xm-primary
            .next
                button
                    height: 50px
                    max-width: 50%
                    line-height: 1
                    font-size: 1.25rem

@media only screen and (min-device-width: 320px) and (max-device-width: 1024px) and (orientation: portrait)
    .question-module
        grid-template-rows: 0.5fr 3fr 2fr
        max-height: 90%
        margin-top: 0
        section
            max-width: 95%
            margin: 0 auto
            padding-top: 1rem
            p
                flex-flow: column
                padding: 0.5rem
                max-width: 100%
                margin: 0
                font-size: 2.3rem
                &.result
                  width: 90%
        footer
            margin-bottom: 2rem
            .option
                width: 90%
                height: auto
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
                    min-height: 125px
                    font-size: 1.75rem
                    padding: .75rem 1rem .5rem
                    // padding-top: 0.45rem
                    &:hover
                      color: $xm-primary
            .next
                width: 100%
                height: 90px
                align-self: flex-end
                padding-bottom: 20px
                button
                    height: 67px
                    max-width: 80%
                    line-height: 1
                    padding-bottom: 0.7rem
                    font-size: 1.5rem
</style>
