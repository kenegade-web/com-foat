<template lang='pug'>
#question-mod.question-module.text-white(:class='{ freeze }')
  include ../../assets/pug/index
  header
      ModulesTimer
  section
      p.text-3xl.leading-normal(v-if='!response') {{ data.text }}
      p.result.relative(v-if='response') {{ correct.includes(question) ? 'Correct!' : 'Not Quite' }}
        span(v-if="this.isCorrect")
          +correct
        span(v-else)
          +incorrect
      p.response-text.mb-20.leading-normal(v-if='response') {{ data.response }}
  footer.flex-col
      .next(@click='handleView' v-if='response')
          button(v-if=' this.end').primary Next
          button(v-else).primary Spin Again
      .option.text-2xl(v-else v-for='option, i in options')
          button(@click='handleAnswer' :data-choice="option" :data-option='i + 1').primary {{ option }}
      //- .dev {{data.options[data.correct]}}

</template>
<script>
import { mapState, mapGetters } from 'vuex'
export default {
    data() {
        return {
          isCorrect: true
        }
    },
    computed: {
        ...mapGetters({ data: 'questionData' }),
        ...mapState(['response', 'question', 'correct', 'freeze', 'end']),
        options() { return this.data.options.slice(1) },
    },

    methods: {
        handleAnswer(event) {
            +event.target.dataset.option === this.data.correct
                ? (this.$store.commit('handleAnswer', true),
                event.currentTarget.classList.add('correct'),
                    this.isCorrect = true)
                : (this.$store.commit('handleAnswer', false),
                event.currentTarget.classList.add('incorrect'),
                this.isCorrect = false)
            this.$store.commit('handleFreeze', { val: true, time: 500 })
            this.$store.commit('handleTimer')
            setTimeout(() => this.$store.commit('handleResponse', true), 500)
            //SET UP ANALYTICS
              this.$store.commit('GA_DATAHANDLE', {
                  question: this.data.text,
                  choice: event.target.dataset.choice,
                  category: '10G Spin | ' + 'Category: ' + this.question.category,
              }
            )
        },
      handleView() {
            this.$store.commit('handleAnimate', 'questionTrans'),
            this.$store.commit('handleFreeze', { val: true, time: 2500 })
        },
    },
}
</script>
<style lang='sass' scoped>
.question-module
    display: grid
    grid-template-rows: 0.5fr .5fr 1.25fr
    width: 100%
    height: 100%
    position: absolute
    z-index: 100
    // left: -100%
    header, section, footer
        @include flex-center
    header
        margin-top: 10%
        p
            font-weight: 400
            text-transform: uppercase
            letter-spacing: 1px
            padding-top: 1rem
            color: $spin-primary
    section
        flex-flow: column
        padding: 0.25rem 0.25rem
        p
            flex-flow: column
            padding: 0.25rem 0.5rem
            margin: 0 10%
            font-weight: 400

            &.response-text
              font-size: 2rem
              margin-bottom: 5%
              margin-top: 1rem
            &.result
                position: relative
                margin: 10%
                text-transform: uppercase
                color: white
                line-height: 1
                font-size: 2.75rem
                padding-bottom: 0
                font-weight: 600
                border-bottom: 3px solid white
                #correct, #incorrect
                      position: absolute
                      width: 80px
                      height: 80px
                      top: -10px
                      margin-left: -40%
                      border: 5px solid
                      border-radius: 100px
                      padding: 10px 9px
    footer
        .option
            width: 70%
            // height: 13%
            text-align: center
            margin: 2% auto
            button
                width: 100%
                font-size: 1.4rem
                padding: 1rem 0.8rem .64rem 0.8rem
                border-width: 4px
                &:hover
                  background: white
                  color: $spin-primary

        .next
            width: 80%
            align-self: center
            padding-bottom: 20px
            button
                width: 60%
                font-size: 1.4rem
                padding: 0.8rem 0.8rem 0.34rem 0.8rem
                &:hover
                  background: white
                  color: $spin-primary
        .dev
            position: absolute
            font-size: 1rem
            color: $x-green
            text-transform: uppercase
            bottom: 2px
            width: 90%
            text-align: right

//

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .question-module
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
                button
                    max-width: 88%
                    height: 65px
                    font-size: 1.5rem
                    &:hover
                      background: white
                      color: $spin-primary

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .question-module
        grid-template-rows: 0.5fr 3fr 1.5fr
        max-height: 97%
        section
            max-width: 95%
            margin: 0 auto
            p
                flex-flow: column
                padding: 0.5rem
                max-width: 100%
                margin: 0
        footer
            .option
                width: 50%
                height: 40%
                // &:nth-child(odd)
                //     text-align: right
                //     padding-right: 15px
                // &:nth-child(even)
                //     text-align: left
                //     padding-left: 15px
                button
                    max-width: 88%
                    font-size: 1.5rem
                    padding: 0.25rem
                    padding-top: 0.45rem
                    &:hover
                      background: white
                      color: $spin-primary
            .next
                width: 100%
                align-self: flex-end
                padding-bottom: 20px
                button
                    max-width: 80%
                    height: 100px
                    line-height: 1
                    padding-bottom: 0.45rem
                    font-size: 2rem
                    &:hover
                      background: white
                      color: $spin-primary
</style>
