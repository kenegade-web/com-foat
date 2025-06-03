<template lang='pug'>
.question-module.max-w-7xl(:class='{ freeze, "img-question": questionContent.type === "image" && !response, response }')
    header
        h1.text-4xl {{ questionContent.category }}
    section
        p(v-if='!response') {{ questionContent.text }}
        p.result(v-if='response') {{ correct.includes(question) ? this.correctHeader : this.incorrectHeader  }}
        p.response-text(v-if='response') {{ questionContent.response }}
    footer(:class='{ }')
        .next(v-if='response')
            button(@click='handleNext').primary next
        .option(:class='{img: questionContent.type === "image" }' v-else v-for='option, i in options')
            button(@click='handleAnswer' :data-choice="option" :data-option='i + 1' v-html="option" v-if="questionContent.type !== 'image'").primary
            button.img(@click='handleAnswer' :data-choice="option" :data-option='i + 1' v-else)
                img.no-click(:src="'img/questions/'+ option")
        //- .dev {{questionContent.options[questionContent.correct]}}

</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'questionData', category: 'category', attackQuestion: 'attackQuestion'}), ...mapState(['response', 'question', 'correct', 'freeze', 'responseHeaderData', 'isAttack']),
        questionContent() {
            return this.isAttack ? this.attackQuestion : this.data
        },
        options() { return this.questionContent.options.slice(1) },
        correctHeader() {
            return this.responseHeaderData.correct[Math.floor(Math.random() * this.responseHeaderData.correct.length)]
        },
        incorrectHeader() {
            return this.responseHeaderData.incorrect[Math.floor(Math.random() * this.responseHeaderData.incorrect.length)]
        }
  },
    mounted() {
        this.$store.commit('handleAnimate', 'question')
        this.$nextTick(() => {
            this.$store.dispatch('audio/handleAudio', {
                mode: 'play',
                audioId: 'questionUp',
            })
        })
    },
    methods: {
        handleAnswer(event) {
            console.log('handleAnswer', +event.target.dataset.option, this.questionContent.correct)
            const isCorrect = event.target.dataset.option == this.questionContent.correct
            
            if (isCorrect) {
                this.$store.commit('handleAnswer', { val: true, choice: event.target.dataset.choice})
                event.currentTarget.classList.add('correct')
                this.$store.dispatch('audio/handleAudio', {
                    mode: 'play',
                    audioId: 'correct',
                })
            } else {
                this.$store.commit('handleAnswer', { val: false, choice: event.target.dataset.choice})
                event.currentTarget.classList.add('incorrect')
                this.$store.dispatch('audio/handleAudio', {
                    mode: 'play',
                    audioId: 'incorrect',
                })
            }
            
            // Freeze the UI during the animation
            this.$store.commit('handleFreeze', { val: true, time: 2500 })
            
            // Show the response after a delay
            setTimeout(() => {
                this.$store.commit('handleResponse', true)
            }, 1000)

            // Analytics
            // this.$store.commit('GA_DATAHANDLE', {
            //     question: this.questionContent.text,
            //     choice: event.target.dataset.choice,
            // })
        },
        handleNext() {
            // Close the question modal and reset response state
            this.$store.commit('toggleModal')
            this.$store.commit('handleResponse', false)
            this.$store.dispatch('audio/handleAudio', {
                mode: 'play',
                audioId: 'click'
            })
            if (this.correct.includes(this.question)) {
                // If answer was correct, update the board and check for win
   
                this.$store.commit('handleSquare')
                this.$store.commit('handleView')
            } else {
                // If answer was incorrect, clear the active square
               
                this.$store.commit('setActiveSquare', '')
                this.$store.commit('handleView')
            }

            // In two player mode, always change turns after an answer
            if (this.$store.state.gameMode === 'two') {
                this.$store.commit('handleTurnChange')
                // Always increment the question counter in two-player mode
            } 
            this.$store.commit('resetQuestion')
            
            // Add a freeze to prevent immediate interaction
            this.$store.commit('handleFreeze', { val: true, time: 2500 })
        },
    },
}
</script>

<style lang='sass' scoped>
.question-module
    $quest: &
    display: grid
    grid-template-rows: 0.5fr 2fr 1.25fr
    @include glowy-grad-bg
    width: 96%
    height: 100%
    max-height: 98%
    border-bottom: 5px #f6f5fa solid
    border-radius: 20px
    position: absolute
    margin-top: 2vh
    z-index: 150
    &.img-question
        grid-template-rows: 0.5fr 1fr 2fr

    header, section, footer
        @include flex-center
    header
        flex-flow: column
        padding-top: 1rem
        p
            font-weight: 400
            font-size: 2.35rem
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
            &.img
                height: auto
                width: 40%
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
                text-transform: none
                &:hover
                  transition: background 0.3s ease-in-out
                  background: $xm-primary
                  // box-shadow: 0 0 19px #5a23b9
                  color: $xm-white
                &.img
                    display: flex
                    flex-direction: column
                    justify-self: center
                    align-self: center
                    background: none
                    max-width: 300px
                    height: auto
                    padding: 0
                    border: 10px solid
                    border-radius: 7px
                    &:hover
                        border-color: $xm-primary
                    img
                        &.no-click
                            pointer-events: none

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
    .question-module
        grid-template-rows: 0.5fr 2.5fr 3fr
        max-height: 100%
        width: 85%
        &.response
            grid-template-rows: 1fr 4fr 1.5fr
            max-height: 80%
        section
            max-width: 95%
            margin: 0 auto
            justify-content: center
            p
                flex-flow: column
                padding: 0.5rem
                max-width: 100%
                margin: 0
                &.result
                    width: 100%
        footer
            margin-bottom: 3rem
            display: flex
            flex-direction: column
            align-items: center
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
                &.img
                    margin: 0 2rem
                    width: 50%
                button
                    max-width:100%
                    font-size: 1.5rem
                    padding: 0.25rem
                    padding-top: 0.45rem
            .next
                width: 75%
                height: 90px
                align-self: center
                padding-bottom: 20px
                button
                    max-width: 80%
                    line-height: 1
                    padding-bottom: 0.45rem
                    font-size: 2rem
</style>
