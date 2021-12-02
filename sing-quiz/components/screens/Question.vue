<template lang='pug'>
.question-screen
    header
        h1(:class='fadeIn()', v-html='data[currentQuestion].copy')
        .hero(:class='fadeLeft()')
            img(:src='data[currentQuestion].image')
    section(:class='{ freeze: isFreeze }')
        button(
            v-for='(option, i) in data[currentQuestion].options',
            :data-option='option[i + 1].value',
            v-html='option[i + 1].copy',
            :style='`order: ${randomOptions[i]}`',
            @click='handleAnswer'
        )
    footer
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    mounted() {
        // randomize answers
        this.$store.commit('handleRandomOptions')
        setTimeout(() => {
            this.$store.commit('preloadImages', [
                'img-result-1.png',
                'img-result-2.png',
                'img-result-3.png',
                'img-result-4.png',
                'img-result-5.png',
            ])
        }, 1000)
    },
    computed: {
        ...mapGetters({ data: 'questions' }),
        ...mapState(['currentQuestion', 'isFade', 'isFreeze', 'randomOptions']),
    },
    methods: {
        handleAnswer(event) {
            let el = event.srcElement
            // convert back to number array
            let val = el.dataset.option.split(',').map((n) => +n)
            // animate button
            el.classList.add('selected')
            // fade in/out hero
            this.$store.commit('handleFade', true)
            // disable click
            this.$store.commit('handleFreeze', true)
            // scroll to top
            this.$store.commit('handleScroll', 0)
            // wait for animation complete
            setTimeout(() => {
                el.classList.remove('selected')
                // add to score array
                this.$store.commit('handleScore', val)
                this.$store.commit('handleFade', false)
                // randomize answers
                this.$store.commit('handleRandomOptions')
                // check if end
                if (this.currentQuestion < 9) {
                    this.$store.commit('handleQuestion')
                    this.$store.commit('GA_PUSH')
                } else {

                    this.$store.commit('handleHighScore')
                    this.$store.commit('UPDATE_RESULT')
                    this.$store.commit('handleView', 'result')
                    this.$store.commit('GA_PUSH')
                    xurealEX.gameEventOver(100, 10, 10)
                }
            }, 1000)
            // enable click
            setTimeout(() => {
                this.$store.commit('handleFreeze', false)
            }, 1250)
            this.handleAudio('play', 'button_click')
        },
        fadeLeft() {
            if (this.currentQuestion !== 0) {
                return this.isFade
                    ? ['fadeOut', 'duration-1000', 'delay-200']
                    : ['fadeInLeft', 'duration-1000']
            }
        },
        fadeIn() {
            if (this.currentQuestion !== 0) {
                return this.isFade
                    ? ['fadeOut', 'duration-1000', 'delay-200']
                    : ['fadeIn', 'duration-1000']
            }
        },
        handleAudio(mode, id) {
            console.log('mode:' + mode + '; id: ' + id)
            this.$store.dispatch('audio/handleAudio', {
                mode: mode,
                audioId: id,
            })
        },
    },
}
</script>

<style lang='sass' scoped>
.question-screen
    overflow: hidden
    header
        height: 435px
        h1
            font-size: 2.75rem
            line-height: 1
            padding: 0 2rem
            font-weight: 700
            margin: 3rem 0
            height: 100px
            text-shadow: 0 0 80px rgb(255 255 255 / 0.45), 0 5px 20px rgb(0 0 0 / 0.65)
        .hero
            margin: 0 auto 0 auto
            width: 650px
    section
        @include flex-center
        flex-flow: row wrap
        width: 100%
        padding-top: 100px
        background-image: url(~assets/img/bg-fade.png)
        background-size: contain
        background-repeat: no-repeat
        background-position: top
        button
            width: 90%
            height: 110px
            max-width: 90%
            font-size: 1.9rem
            padding: 1rem 0.5rem
            margin: 0 0 3rem 0
            box-shadow: 0 0 60px rgb(255 255 255 / 0.25), 0 6px 16px rgb(0 0 0 / 0.55)
    footer
        height: 200px
@media (min-width: 1080px)
    .question-screen
        header
            height: 335px
            h1
                height: 50px
                padding: 0 5rem
        section
            width: 100%
            justify-content: space-between
            background-size: cover
            background-position: bottom
            padding: 150px 4%
            button
                max-width: 48%
                margin: 0 0 1.5rem 0
</style>
