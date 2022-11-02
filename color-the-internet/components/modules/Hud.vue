<template lang="pug">
.hud-screen
    .button.start(v-if='view === "start"')
        button(
            @click='handleView("intro"), handleAudio("play", "music")',
            :disabled='freeze'
        ) Click here to Start
        button.glow Click here to Start
    .button.start(v-if='view === "intro"')
        button(@click='handleView("select")', :disabled='freeze') Let's Go
        button.glow Let's Go
    .button.select(
        v-if='view === "select"',
        v-for='(category, i) in categories',
        :class='completeClass(i)'
    )
        button(@click='handleView(`category-${i + 1}`)', :disabled='freeze') {{ category }}
        button.glow {{ category }}
    .button.letter(
        v-if='view === "question" && !nextQuestion',
        v-for='(option, id) in currentQuestion.options',
        :class='currentCategory'
    )
        button(@click='handleAnswer($event)', :id='id', :disabled='freeze') {{ answers[id] }}
        button.glow {{ answers[id] }}
    .button.next(v-if='view === "question" && nextQuestion')
        button(@click='handleNext()', :disabled='freeze', v-html='nextText')
        button.glow(v-html='nextText')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '@/assets/js'
export default {
    mixins: [animations],
    computed: {
        ...mapState([
            'view',
            'answers',
            'categories',
            'currentCategory',
            'currentQuestion',
            'categoryComplete',
            'categoryIncomplete',
            'currentLevel',
            'currentScore',
            'nextQuestion',
            'nextCategory',
            'fact',
            'freeze',
            'lastCategory',
        ]),
        ...mapGetters(['complete']),
        nextText() {
            return this.currentLevel < 3 ? 'next question' : (this.currentLevel === 3 && !this.nextCategory || this.currentLevel === 3 && this.lastCategory) ? 'next' : 'next category'
        },
    },
    methods: {
        handleAnswer(event) {
            const el = event.target
            const id = el.id
            // // Correct
            if (id === this.currentQuestion.correct + '') {
                // animate correct / drop / next / result / fact
                this.playCorrect(
                    el,
                    this.currentCategory,
                    this.currentCategory[this.currentCategory.length - 1]
                )
                this.$store.commit('handleMap', [
                    1,
                    this.currentCategory[this.currentCategory.length - 1],
                    this.currentLevel,
                ])
                //   <---------->
                // setup google and elevux reporting
                this.$store.commit('GA_DATASET', {
                    question: this.currentQuestion.text,
                    choice: this.currentQuestion.options[id],
                    value: 1,
                    textvalue: 'correct'
                })
                this.$nextTick(() => {
                    this.$store.dispatch('pushData')
                })
                this.$store.commit('handleAnswer')
                this.handleAudio('play', 'correct')
            }
            // Incorrect
            if (id !== this.currentQuestion.correct + '') {
                // animate incorrect / drop / next / result / fact
                this.playIncorrect(
                    el,
                    this.currentCategory,
                    this.currentCategory[this.currentCategory.length - 1],
                    this.currentQuestion.correct
                )
                this.$store.commit('handleMap', [
                    0,
                    this.currentCategory[this.currentCategory.length - 1],
                    this.currentLevel,
                ])
                this.handleAudio('play', 'incorrect')
                //   <---------->
                // setup google and elevux reporting
                this.$store.commit('GA_DATASET', {
                    question: this.currentQuestion.text,
                    choice: this.currentQuestion.options[id],
                    value: 0,
                    textvalue: 'incorrect'
                })
                this.$nextTick(() => {
                    this.$store.dispatch('pushData')
                })
            }
            // last Question in Category
            if (this.currentLevel === 3) {
                this.$store.commit('handleProgress')
                // setTimeout(() => {
                //     this.showFact(
                //         this.currentCategory,
                //         this.currentCategory[this.currentCategory.length - 1]
                //     )
                // }, 1150)
                // all categories complete
                if (this.complete.length === 4) {
                    this.$store.commit('lastCategory')
                    // this.hudSwitch(6)
                }
            } else {
                setTimeout(() => {
                    this.hudSwitch(6)
                }, 2000)

                setTimeout(() => {
                    this.$store.commit('handleFact', true)
                }, 5000)
            }
        },
        handleNext() {

            if (this.currentLevel === 3 && !this.nextCategory) {

                this.showFact(this.currentCategory, this.currentCategory[this.currentCategory.length - 1])

                this.$store.commit('handleNextCategory', true) // for button

            }

            else if (this.currentLevel === 3 && this.nextCategory) {
                if (this.complete.length === 4) {
                    setTimeout(() => {
                        this.$store.commit('handleEnding', true)
                    }, 250);
                    //win
                    if (this.currentScore >= 9) {
                        this.playEnd()
                        this.$store.commit('handleWin')
                    }
                    // lose
                    else {
                        this.playEnd()
                    }
                    this.$nextTick(() => {
                        this.$store.commit('GA_RESULTSET')
                    })
                } else {
                    this.resetSelect()
                    setTimeout(() => {
                        this.$store.commit('handleView', 'select')
                    }, 1000)
                }
                this.$store.commit('handleNextCategory', false)


            } else {
                this.dropScreens(this.currentCategory, this.currentCategory[this.currentCategory.length - 1], this.currentLevel)
                this.handleAudio('play', 'screen_drop')
                setTimeout(() => {
                    this.$store.commit('handleQuestion')
                }, 500)
            }
        },
        handleView(val) {
            if (this.view === 'select') {
                this.spinCircle(val)
                this.playDevice()
                this.handleAudio('volume-down', 'music')
                setTimeout(() => {
                    this.handleAudio('play', 'slidein_wobble')
                    this.$store.commit('handleView', val)
                    this.$store.commit('handleOrder')
                }, 1350)
            } else if (this.view === 'start') {
                this.playFade('start')
                setTimeout(() => {
                    this.$store.commit('handleView', val)
                }, 2500)
            } else {
                this.$store.commit('handleView', val)
                this.$store.commit('GA_STARTENDDATAPUSH', 'start')
            }
        },

        handleAudio(mode, id) {
            console.log('mode:' + mode + '; id: ' + id)
            this.$store.dispatch('audio/handleAudio', {
                mode: mode,
                audioId: id,
            })
        },
        completeClass(i) {
            return {
                complete: this.categoryComplete.includes(i + 1),
                incomplete: this.categoryIncomplete.includes(i + 1),
            }
        },
    },
}
</script>

<style lang="sass" scoped>
.hud-screen
    display: flex
    flex-wrap: wrap
    justify-content: center
    align-content: space-evenly
    width: 100vw
    height: 100%
    position: absolute
    top: 24%
    visibility: hidden
    z-index: 100
    @media(max-width: 600px)
        justify-content: space-evenly
    .button
        flex: auto
        display: flex
        max-width: 280px
        width: 100%
        height: 80px
        justify-content: center
        align-items: center
        z-index: 100
        button
            font-size: 1.4rem
            background: transparentize($st-dark, 0.6)
        &:first-child
            max-width: 320px
            button
                width: 300px
        &.letter
            max-width: 240px
            font-size: 1.8rem
            padding: 0.6rem 0.5rem 0.2rem 0.5rem
            button
                border-color: white
                width: 220px
            // &.category-1
            //     button
            //         border-color: $x-yellow
            // &.category-2
            //     button
            //         border-color: $x-green
            // &.category-3
            //     button
            //         border-color: $x-orange
            // &.category-4
            //     button
            //         border-color: $x-blue
        &.start
            button
                width: 330px
                color: white
                border-color: white
        &.howto
            button
                width: 330px
        &.select
            button
                color: white
                border-color: white
        &.next
            max-width: 100%
            button
                width: 320px
        @media(max-width: 600px)
            max-width: 200px
.incomplete
    button
        border-color: rgb(255 255 255 / 25%) !important
        color: rgb(255 255 255 / 25%) !important
        background: rgb(255 255 255 / 35%) !important
        filter: none
        pointer-events: none
.complete
    button
        border-color: rgb(64 75 121 / 15%) !important
        color: rgb(64 75 121 / 15%) !important
        background: rgb(64 75 121 / 35%)
        pointer-events: none
    &:nth-child(1)
        button:not(.glow)
            background: transparentize($x-yellow, 0.05 )
            color: lighten($x-yellow, 12%) !important
            border-color: lighten($x-yellow, 12%) !important
    &:nth-child(2)
        button:not(.glow)
            background: transparentize($x-orange, 0.05 )
            color: lighten($x-orange, 12%) !important
            border-color: lighten($x-orange, 12%) !important
    &:nth-child(3)
        button:not(.glow)
            background: transparentize($x-red, 0.05 )
            color: lighten($x-red, 12%) !important
            border-color: lighten($x-red, 12%) !important
    &:nth-child(4)
        button:not(.glow)
            background: transparentize($x-purple, 0.05 )
            color: lighten($x-purple, 12%) !important
            border-color: lighten($x-purple, 12%) !important
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .hud-screen
        height: auto
        width: 98%
        top: auto
        bottom: 4vh
        justify-content: space-around
        .button
            max-width: 48%
            width: 48%
            &:first-child
                max-width: 48%
                button
                    width: 48%
            &.letter
                max-width: 48%
                button
                    width: 48%
            button
                width: 48%

</style>
