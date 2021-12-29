<template lang="pug">
.hud-screen
    .button.start(v-if='view === "start"')
        button(@click='handleView("intro")', :disabled='freeze') take the screens
        button.glow take the screens
    .button.howto(v-if='view === "intro"')
        button(@click='handleView("select")', :disabled='freeze') take the screens
        button.glow take the screens
    .button(v-if='view === "select"', v-for='(category, i) in data.categories')
        button.select(
            @click='handleView(`category-${i + 1}`)',
            :disabled='freeze'
        ) {{ category }}
        button.select.glow {{ category }}
    .button.letter(
        v-if='view === "question"',
        v-for='(option, i) in data.letterArray',
        :class='currentCategory'
    )
        button(@click='handleAnswer($event)', :id='i', :disabled='freeze') {{ option }}
        button.glow {{ option }}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '@/assets/js'
export default {
    mixins: [animations],
    computed: {
        ...mapGetters({}),
        ...mapState([
            'data',
            'view',
            'currentCategory',
            'currentQuestion',
            'currentLevel',
            'levelProgress',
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
                // animate correct
                this.playCorrect(
                    el,
                    this.currentCategory,
                    this.currentLevel,
                    this.levelProgress
                )
                console.log('correct')
                this.$store.commit('handleAnswer')
            }

            // // Incorrect
            if (id !== this.currentQuestion.correct + '') {
                // animate correct
                this.playIncorrect(
                    el,
                    this.currentCategory,
                    this.currentLevel,
                    this.levelProgress
                )
                console.log('incorrect')
                this.$store.commit('handleAnswer')
            }
        },
        handleView(val) {
            if (this.view === 'select' && val.includes('category')) {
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
            button
                padding: 1.1rem 2.5rem 0.5rem 2.5rem
                font-size: 2rem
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
                border-color: white
        @media(max-width: 600px)
            max-width: 200px
        button
            position: absolute
            display: block
            width: 260px
            color: white
            border-color: white
            font-size: 1.2rem
            border: 6px solid
            text-transform: uppercase
            border-radius: 50px
            padding: 0.8rem 0.5rem 0.6rem 0.5rem
            background: transparentize($st-black, 0.1)
            z-index: 10
            &.glow
                filter: url(#blur)
                pointer-events: none
                background: none
            @media(max-width: 667px)
                width: 240px
</style>
