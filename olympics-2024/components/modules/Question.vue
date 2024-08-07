<template lang="pug">
.question-module
    .question
        section
            .modal(:class='{alt: response}' v-if="data")
                header
                    //- h1 &nbsp;
                section
                    p(v-if='!response') {{ data.text }}
                    p.result(v-if='response') {{ answer ?  data.right : data.wrong }}
                    p.response(v-if='response') {{ data.response }}
                footer(v-if="options")
                    .next(v-if='response')
                        button.primary(@click='handleNext').primary next
                    .option(v-else v-for='option, i in options')
                        button.primary(@click='handleAnswer' :data-choice="option" :data-option='i + 1').primary {{ option }}
                    //- .dev {{data.options[data.correct]}}
        footer
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'questionData' }),
        ...mapState(['question', 'response', 'answer', 'howto', 'correct', 'round']),
        options() {
            return this.data.options.slice(1)
        },
    },
    mounted() {
        this.$store.commit('setAnimate', 'question')
    },
    methods: {
        handleAnswer(event) {
            const isCorrect = +event.target.dataset.option === this.data.correct
            this.$store.commit('handleAnswer', isCorrect)
            event.currentTarget.classList.add(isCorrect ? 'correct' : 'incorrect')
            setTimeout(() => this.$store.commit('handleResponse', true), 2000)
            this.$store.commit('handleFreeze', { val: true, time: 2500 })
             //SET UP ANALYTICS
            this.$store.commit('GA_DATAHANDLE', {
                    question: this.data.text,
                    choice: this.data.options[+event.target.dataset.option],
                    correct: +isCorrect
                }
            )
        },
        handleNext() {
            this.$store.commit('handleFreeze', { val: true, time: 1500 })
            this.round == 1 ? 
                setTimeout(() => {
                    this.question === 4 ? this.$store.commit('setAnimate', 'fadeQuestion') : this.$store.commit('nextQuestion')
                }, 500) :
                setTimeout(() => {
                    this.question === 8 ? this.$store.commit('setAnimate', 'fadeQuestion') : this.$store.commit('nextQuestion')
                }, 500)
        },
    },
}
</script>

<style lang="sass" scoped>
.question-module
    display: flex
    justify-content: center
    position: relative
    width: 100%
    z-index: 1
    // @include max
    .question
        opacity: 0
        display: grid
        grid-template-rows: auto 4fr 0.5fr
        width: 100%
        header, section, footer
            @include flex-center
        header
            position: relative
        section
            flex-flow: column
            h1
                @include x-font-bold
                font-size: 2.85rem
                font-weight: 500
                color: $cb-white
                line-height: 1.15
                margin: 0
            .modal
                position: relative
                display: grid
                grid-template-rows: auto auto 1fr
                width: 80%
                max-width: 1200px
                height: auto
                margin-top: 25px
                border-radius: 2px
                border: 1px solid
                box-shadow: 0 0 10px black
                color: $cb-white
                opacity: 1 //
                background: transparentize($cb-dark, .1)
                header, section, footer
                    @include flex-center
                    padding: 0 5%
                header
                    padding-top: 5%
                    h1
                        @include x-font-bold
                        font-weight: 500
                        font-size: 3rem
                        letter-spacing: 1px
                        text-transform: uppercase
                        text-shadow: 4px -4px 0 rgb(0 0 0 / 0.15), 4px 4px 0 rgb(0 0 0 / 0.15), -4px 4px 0 rgb(0 0 0 / 0.15), -4px -4px 0 rgb(0 0 0 / 0.15)
                section
                    @include x-font
                    max-width: 900px
                    margin: auto
                    p
                        font-size: 2rem
                        font-weight: 300
                        letter-spacing: 1px
                        line-height: 1.35
                        text-shadow: 0 0 30px rgb(0 34 17 / 80%)
                        &.result
                            font-weight: 700
                            font-size: 3rem
                            text-transform: uppercase
                        &.response
                            font-size: 1.55rem
                            padding-bottom: 1rem
                            font-weight: 100
                            
                footer
                    flex-flow: row wrap
                    align-items: flex-start
                    margin-bottom: 1rem
                    padding: 3%
                    .option
                        font-weight: 100
                        width: 50%
                        height: 40%
                        &:nth-child(odd)
                            text-align: right
                            padding-right: 15px
                        &:nth-child(even)
                            text-align: left
                            padding-left: 15px
                        button
                            font-weight: 100
                            font-size: 1.2rem
                            max-width: 80%
                            height: 100%
                            min-height: 75px
                            margin: 1rem auto
                    .next
                        width: 80%
                        align-self: flex-end
                        padding-bottom: 20px
                        button
                            height: 65px
                            max-width: 40%
                            padding-top: 1rem
                    .dev
                        position: absolute
                        font-size: 1rem
                        color: $cb-red
                        text-transform: uppercase
                        bottom: 2px
                        width: 90%
                        text-align: right

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .question-module
        height: 100vh
        .question
            display: flex
            height: 100vh
            section
                .modal
                    grid-template-rows: 0.5fr auto
                    width: 92%
                    // margin-top: 10vh
                    &.alt
                        grid-template-rows: 0.5fr auto
                    header
                        display: none
                        h1
                            font-size: 3rem
                            max-width: 80%
                            line-height: 1.15
                    section
                        height: 100%
                        p
                            font-size: 2rem
                            padding: 1rem 0
                        .response
                            height: auto
                            align-content: flex-start
                            img
                                width: 98%
                                max-height: 100%
                                margin: -1.5rem auto  0 auto
                            p
                                font-size: 2rem
                                padding: 1rem 0 3rem 0
                    footer
                        flex-flow: column
                        align-items: center
                        transform: translate(0px, 0px) !important
                        button
                                height: 90px
                                max-width: 98%
                                font-size: 1.5rem
                        .option
                            width: 100%
                            text-align: center !important
                            padding-right: 5px !important
                            padding-left: 5px !important
                            margin-bottom: 1rem
                            button
                                height: 80%
                                max-width: 90%
                                margin: 5% auto
                                align-items: center
                                font-size: 1.5rem
                        .next
                            align-self: center
                            
</style>
