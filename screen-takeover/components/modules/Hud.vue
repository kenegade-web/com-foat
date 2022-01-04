<template lang="pug">
.hud-screen
    .button.start(v-if='view === "start"')
        button(@click='handleView("intro")', :disabled='freeze') take the screens
        button.glow take the screens
    .button.howto(v-if='view === "intro"')
        button(@click='handleView("select")', :disabled='freeze') take the screens
        button.glow take the screens
    .button.select(
        v-if='view === "select"',
        v-for='(category, i) in categories'
    )
        button(@click='handleView(`category-${i + 1}`)', :disabled='freeze') {{ category }}
        button.glow {{ category }}
    .button.letter(
        v-if='view === "question"',
        v-for='(option, id) in currentQuestion.options',
        :class='currentCategory'
    )
        button(@click='handleAnswer($event)', :id='id', :disabled='freeze') {{ answers[id] }}
        button.glow {{ answers[id] }}
    .button.next(v-if='view === "question" && fact')
        button(@click='handleNext', :disabled='freeze') Next Category
        button.glow Next Category
</template>

<script>
import { mapState } from 'vuex'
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
            'fact',
            'freeze',
        ]),
    },
    methods: {
        handleAnswer(event) {
            const el = event.target
            const id = el.id
            // // Correct
            if (id === this.currentQuestion.correct + '') {
                // animate correct / drop / next / result / fact
                console.log(id, 'correct')
                this.playCorrect(
                    el,
                    this.currentCategory,
                    this.currentCategory[this.currentCategory.length - 1],
                    this.currentLevel
                )
                this.updateMap(
                    'correct',
                    this.currentCategory[this.currentCategory.length - 1],
                    this.currentLevel
                )
                this.$store.commit('handleAnswer')
                setTimeout(() => {
                    this.$store.commit('handleQuestion')
                }, 6000)
            }
            // Incorrect
            if (id !== this.currentQuestion.correct + '') {
                // animate incorrect / drop / next / result / fact
                console.log(id, 'incorrect')
                this.playIncorrect(
                    el,
                    this.currentCategory,
                    this.currentCategory[this.currentCategory.length - 1],
                    this.currentLevel
                )
                this.updateMap(
                    'incorrect',
                    this.currentCategory[this.currentCategory.length - 1],
                    this.currentLevel
                )
                setTimeout(() => {
                    this.$store.commit('handleQuestion')
                }, 6000)
            }
            // last Question in Category
            if (this.currentLevel === 3) {
                console.log('is 3')
                this.$store.commit('handleProgress')
                // all categories complete
                if (
                    [...this.categoryComplete, ...this.categoryIncomplete]
                        .length === 4
                ) {
                    // win
                    if (this.categoryComplete.length === 4) {
                        console.log('win')
                        this.playEnd(
                            el,
                            this.currentCategory,
                            this.currentCategory[
                                this.currentCategory.length - 1
                            ],
                            this.currentLevel
                        )
                    }
                    // lose
                    else if (this.categoryComplete.length !== 4) {
                        console.log('lose')
                        this.playEnd(
                            el,
                            this.currentCategory,
                            this.currentCategory[
                                this.currentCategory.length - 1
                            ],
                            this.currentLevel
                        )
                    }
                } else {
                    this.$store.commit('handleFact', true)
                }
            }
        },
        handleNext() {
            this.playNext()
            this.$store.commit('handleQuestion')
            this.fadeOutIn('question-title')
            setTimeout(() => {
                this.$store.commit('handleNext')
                setTimeout(() => {
                    this.updateMap(
                        'correct',
                        this.currentCategory[this.currentCategory.length - 1],
                        this.currentLevel
                    )
                }, 5)
            }, 1350)
        },
        handleView(val) {
            if (this.view === 'select') {
                this.spinCircle(val)
                setTimeout(() => {
                    this.$store.commit('handleView', val)
                    this.$store.commit('handleOrder')
                }, 1350)
            } else {
                this.$store.commit('handleView', val)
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
        &.letter
            max-width: 240px
            font-size: 1.8rem
            padding: 0.6rem 0.5rem 0.2rem 0.5rem
            button
                width: 220px
            &.category-1
                button
                    border-color: $x-yellow
            &.category-2
                button
                    border-color: $x-green
            &.category-3
                button
                    border-color: $x-orange
            &.category-4
                button
                    border-color: $x-blue
        &.start
            button
                width: 330px
                color: white
                border-color: $x-yellow
                background: transparentize($st-dark, 0.35)
        &.howto
            button
                width: 330px
                background: transparentize($st-dark, 0.35)
        &.select
            button
                color: white
                border-color: white
        &.next
            opacity: 0
            display: none
            max-width: 100%
            button
                width: 320px
        @media(max-width: 600px)
            max-width: 200px
</style>
