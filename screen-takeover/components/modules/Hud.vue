<template lang="pug">
.hud-screen
    .button.start(v-if='view === "start"')
        button(@click='handleView("intro")') take the screens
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
            'questions',
            'answers',
            'categories',
            'currentCategory',
            'currentQuestion',
            'currentLevel',
            'levelProgress',
            'fact',
            'freeze',
        ]),
    },
    methods: {
        handleAnswer(event) {
            const el = event.target
            const id = el.id
            console.log(event)
            // // Correct
            if (id === this.currentQuestion.correct + '') {
                // animate correct / drop / next / result / fact
                this.playCorrect(
                    el,
                    this.currentCategory,
                    this.currentCategory[this.currentCategory.length - 1],
                    this.currentLevel
                )
                console.log('correct')
                this.$store.commit('handleAnswer')
                setTimeout(() => {
                    this.$store.commit('handleQuestion')
                }, 6000)
            }

            // // Incorrect
            if (id !== this.currentQuestion.correct + '') {
                // animate incorrect / drop / next / result / fact
                this.playIncorrect(
                    el,
                    this.currentCategory,
                    this.currentCategory[this.currentCategory.length - 1],
                    this.currentLevel
                )
                console.log('incorrect')
                this.$store.commit('handleAnswer')
                setTimeout(() => {
                    this.$store.commit('handleQuestion')
                }, 6000)
            }
        },
        handleNext() {
            this.playNext()
            this.$store.commit('handleQuestion')
            setTimeout(() => {
                this.$store.commit('handleNext')
            }, 1350)
        },
        handleView(val) {
            if (this.view === 'select' && val.startsWith('category')) {
                this.spinCircle(val)
                setTimeout(() => {
                    this.$store.commit('handleView', val)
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
            button
                padding: 0.8rem 2rem 0.3rem 2rem
                font-size: 2rem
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
                width: 400px
                padding: 0.9rem 2.5rem 0.5rem 2.5rem
                font-size: 2rem
                color: white
                border-color: $x-yellow
                background: transparentize($st-black, 0.35)
        &.howto
            button
                width: 400px
                padding: 0.9rem 2.5rem 0.5rem 2.5rem
                font-size: 2rem
                background: transparentize($st-black, 0.35)
        &.select
            button
                color: white
                font-size: 1.4rem
                padding: 0.7rem 0.5rem 0.4rem 0.5rem
                border-color: white
        &.next
            opacity: 0
            display: none
            max-width: 100%
            button
                width: 400px
                padding: 0.9rem 2.5rem 0.5rem 2.5rem
                font-size: 2rem
        @media(max-width: 600px)
            max-width: 200px
</style>
