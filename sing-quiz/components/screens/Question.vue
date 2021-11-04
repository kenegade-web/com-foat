<template lang='pug'>
.question-screen
    header
        h1 {{ data[currentQuestion].copy }}
        .hero(:class='fade()')
            img(:src='data[currentQuestion].image')
    section
        button(
            v-for='(option, i) in data[currentQuestion].options',
            :data-option='option[i + 1].value',
            v-html='option[i + 1].copy',
            @click='handleAnswer'
        )
    footer
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'questions' }),
        ...mapState(['currentQuestion', 'isFade']),
    },
    methods: {
        handleAnswer(event) {
            let el = event.srcElement
            // convert back to number array
            let val = el.dataset.option.split(',').map((n) => +n)
            el.classList.add('selected')
            this.$store.commit('handleFreeze', true)
            this.$store.commit('handleFade', true)
            setTimeout(() => {
                el.classList.remove('selected')
                this.$store.commit('handleScore', val)
                this.$store.commit('handleNext')
                this.$store.commit('handleFade', false)
                this.$store.commit('handleFreeze', false)
                if (this.currentQuestion < 9) {
                    this.$store.commit('handleQuestion')
                } else {
                    this.$store.commit('handleView', 'result')
                }
            }, 1000)
        },
        fade() {
            if (this.currentQuestion !== 0) {
                return this.isFade
                    ? ['fadeOut', 'duration-1000', 'delay-200']
                    : ['fadeInLeft', 'duration-1000']
            }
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
        .hero
            margin: 0 auto 0 auto
            width: 650px
    section
        width: 100%
        padding-top: 100px
        background-image: url(/img/bg-fade.png)
        background-size: contain
        background-repeat: no-repeat
        background-position: top
        button
            width: 90%
            height: 120px
            font-size: 1.9rem
            padding: 1rem 0.5rem
            margin: 0 0 3rem 0
            &.selected
                animation: selected 1s
        // h1
        //     font-size: 3.5rem
        //     padding: 0 1rem
        //     font-weight: 700
        //     margin-top: 2rem
        // p
        //     font-family: open-sans, sans-serif
        //     font-size: 2rem
        //     padding: 2rem 4rem
        //     min-height: 350px
    footer
        width: 100%
        height: 100px
</style>