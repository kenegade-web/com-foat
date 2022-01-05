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
        button(@click='handleNext()', :disabled='freeze') {{ next ? "next question" : "next category" }}
        button.glow {{ next ? "next question" : "next category" }}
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
            'nextQuestion',
            'fact',
            'freeze',
        ]),
        ...mapGetters(['complete']),
    },
    data() {
        return {
            next: true,
        }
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
                this.$store.commit('handleMap', [
                    1,
                    this.currentCategory[this.currentCategory.length - 1],
                    this.currentLevel,
                ])
                this.$store.commit('handleAnswer')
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
                this.$store.commit('handleMap', [
                    0,
                    this.currentCategory[this.currentCategory.length - 1],
                    this.currentLevel,
                ])
            }
            // last Question in Category
            if (this.currentLevel === 3) {
                console.log('is 3')
                this.$store.commit('handleProgress')
                setTimeout(() => {
                    this.showFact(
                        this.currentCategory,
                        this.currentCategory[this.currentCategory.length - 1]
                    )
                }, 1150)
                // all categories complete
                if (this.complete.length === 4) {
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
                    setTimeout(() => {
                        this.hudSwitch(6)
                    }, 2000)

                    setTimeout(() => {
                        this.$store.commit('handleFact', true)
                    }, 5000)
                }
            }
        },
        handleNext() {
            if (this.currentLevel === 3) {
                this.$store.commit('handleView', 'select')
                this.$nextTick(() => {
                    this.resetSelect()
                })
            } else {
                this.dropScreens(
                    this.currentCategory,
                    this.currentCategory[this.currentCategory.length - 1],
                    this.currentLevel
                )
                setTimeout(() => {
                    this.$store.commit('handleQuestion')
                }, 3000)

                if (this.currentLevel === 2) {
                    setTimeout(() => {
                        this.next = false
                    }, 2800)
                }
            }

            // this.playNext()
            // this.$store.commit('handleQuestion')
            // this.fadeOutIn('question-title')
            // setTimeout(() => {
            //     this.$store.commit('handleNext')
            //     setTimeout(() => {
            //         this.updateMap(
            //             'correct',
            //             this.currentCategory[this.currentCategory.length - 1],
            //             this.currentLevel
            //         )
            //     }, 5)
            // }, 1350)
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
         handleAudio(mode, id) {
            console.log('mode:' + mode + '; id: ' + id)
            this.$store.dispatch('audio/handleAudio', {
                mode: mode,
                audioId: id,
            })
        },
        completeClass(i) {
            return { complete: this.complete.includes(i + 1) }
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
            max-width: 100%
            button
                width: 320px
        @media(max-width: 600px)
            max-width: 200px
.complete
    button
        opacity: 0.35 !important
        border-color: $st-light !important
        color: $st-light !important
        background: $st-dark
        pointer-events: none
</style>
