<template lang='pug'>
.hud-screen(:class='[view]')
    template()
        .button.main
            button(@click='handleButton').fade-enter.fade-enter-active {{buttonText}}
</template>

<script>
import { mapState } from 'vuex'
import gsap from 'gsap'
export default {
    computed: {
        ...mapState([
            'data',
            'view',
            'currentCategory',
            'currentQuestion',
            'showResponse',
            'showResult',
            'showInfo',
            'buttonText'
        ]),
    },
    methods: {
        handleButton(event, val) {
            const el = event.target
            el.classList.remove('fade-enter-active')
            setTimeout(() => {
                this.handleButtonText()
              }, 1000)
              setTimeout(() => {
                el.classList.add('fade-enter-active')
              }, 4000);

            this.view === 'start'
                ? this.handleView('next-howto')
                : this.view === 'how-to'
                ? this.handleView('next-categories')
                : this.view === 'categories'
                ? this.handleView('next-questions')
                : null

            //play audio
        },
        handleAnswer(event) {
            const el = event.target
            const id = el.id
            const option = document.querySelector(`#id-${id}`)
            console.log(event)
            // // Correct
            if (id === this.currentQuestion.correct + '') {
                // animate
                el.classList.add('correct')
                option.classList.add('correct')
                // diable button
                this.$store.commit('handleAnswer')
                //play audio
                // this.handleAudio('play', 'correct')
            }

            // // Incorrect
            if (id !== this.currentQuestion.correct + '') {
                // animate
                el.classList.add('incorrect')
                option.classList.add('incorrect')

                // diable button
                setTimeout(() => {
                    // stop animate
                    el.classList.remove('incorrect')
                    option.classList.remove('incorrect')
                }, 2000)
                //play audio
                // this.handleAudio('play', 'incorrect')
            }

        },
        handleNext() {
            this.$store.commit('handleQuestion')
            this.$store.commit('toggleResponse')
        },
        handleView(val) {
          this.$store.commit('handleView', val)
        },
        handleButtonText(val) {
          let text = ''
          this.view === 'how-to' ? text = 'NEXT' :
          this.view === 'categories' ? text = 'LET\'S SAVE HISTORY' : null
          this.$store.commit('handleButtonText', text)
        },
        nextCategory() {
                this.handleView('next-category')
        },
        handleAudio(mode, id) {
            console.log('mode:' + mode + '; id: ' + id)
            // this.$store.dispatch('audio/handleAudio', {
            //     mode: mode,
            //     audioId: id,
            // })
        },
    },
}
</script>

<style lang='sass' scoped>
.hud-screen
    position: fixed
    max-width: 100%
    height: 200px
    bottom: 0
    display: flex
    flex-wrap: wrap
    justify-content: center
    width: 100%
    z-index: 19
    &:after
        content: ''
        position: absolute
        display: block
        background: darken($tt-blue, 10%)
        border-radius: 12px 12px 0 0
        box-shadow: 0 0 60px darken($tt-blue, 10%)
        width: 100%
        height: 100%
        filter: url(#glow2)
        opacity: 0.2
    .button
        flex: auto
        display: flex
        max-width: 300px
        width: 100%
        justify-content: center
        align-items: center
        &.letter
            max-width: 330px
            button
                padding: 1rem 2.5rem 0.6rem 2.5rem
                font-size: 2rem
        button
            position: absolute
            display: block
            width: 270px
            font-size: 1.3rem
            text-transform: uppercase
            padding: 1.4rem 0.5rem 1.3rem 0.5rem
            background: $hist-red
            z-index: 10
            &.correct
                animation: correct 2s ease infinite
            &.incorrect
                animation: incorrect 2s ease infinite
            &.glow
                filter: url(#glow)
                pointer-events: none
        &.main
            position: absolute
            width: 100%
            max-width: 100%
            button
                padding: 1rem 2.5rem 0.8rem 2.5rem
                font-size: 2rem
                width: auto

@media (max-width: 1370px)
    .hud-screen
        width: 74%
        .button
            max-width: 255px
            button
                width: 230px
                font-size: 1.15rem
@media (max-width: 1270px)
    .hud-screen
        height: 250px
        padding-bottom: 50px
@media (max-width: 900px)
    .hud-screen
        width: 100%
@media (max-width: 768px)
    .hud-screen
        height: 335px
        padding-bottom: 50px
@media (max-width: 745px)
    .hud-screen
        height: 30%
        bottom: 0
        .button.main
            top: 50%
        &.question
            width: 85%
            margin-right: 25%
            .button.letter
                max-width: 45%
                button
                    width: 220px
</style>
