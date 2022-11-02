<template lang='pug'>
.question-module
    .questions
        .question {{ currentQuestion.text }}
        .options
            .option(v-for='(option, id) in currentQuestion.options')
                span(:id='`id-${id}`') {{ answers[id] }}
                span(:class="{ 'pt-3': option.length < 30 }") {{ option }}
    .result
        span {{ currentQuestion.result }}
        .progress
    .fact
        h4 {{ questions[currentCategory].facttitle }}
        h1 {{ questions[currentCategory].facts[(Math.random() * 4) | 0] }}
</template>

<script>
import { animations } from '@/assets/js'
import { mapState, mapGetters } from 'vuex'
export default {
    mixins: [animations],
    computed: {
        ...mapGetters({}),
        ...mapState([
            'questions',
            'answers',
            'currentCategory',
            'currentQuestion',
            'result',
        ]),
    },
    mounted() {
        this.$store.dispatch('handleQuestion')
        this.spinMap(this.currentCategory)
    },
    methods: {
        handleView(val) {
            this.$store.commit('handleView', val)
        },
    },
}
</script>

<style lang='sass' scoped>
.question-module
    @include full
    @include flex-center
    width: 90vh
    height: 45vh
    font-size: 1.5rem
    letter-spacing: -0.015em
    .questions
        position: absolute
        display: flex
        flex-direction: column
        justify-content: center
        // justify-content: flex-start
        align-items: center
        text-transform: uppercase
        line-height: 1.25
        // text-shadow: 2px 8px 10px rgb(0 0 0 / 100%), 0 6px 18px rgb(255 255 255 / 55%)
        width: 100%
        height: 100%
        max-width: 800px
        max-height: 333px
        padding: 0.5rem 0 0 0.25rem
        opacity: 1
        z-index: 90
        // &.truefalse
        //     justify-content: flex-end
        .question
            padding: 1rem 1rem 0.5rem 1rem
            width: 100%
            margin: 0 0 1.5rem 0.5rem
            text-align: left
        .options
            display: flex
            flex-wrap: wrap
            width: 100%
            .option
                display: flex
                flex: 50%
                padding: 1rem 0 0 0
                text-align: left
                &:nth-child(1), &:nth-child(2)
                    padding: 0
                span
                    &:nth-child(1)
                        width: 40px
                        height: 40px
                        margin-left: 5%
                        color: #676d7c
                        font-weight: 900
                        background-color: white
                        border-radius: 3px
                        display: flex
                        justify-content: center
                        padding-top: 8px
                    &:nth-child(2)
                        margin-left: 5%
                        margin-top: -2px
                        font-size: 1.5rem
                        width: 80%
    .result, .fact
        position: absolute
        display: flex
        justify-content: center
        align-items: center
        width: 100%
        height: 100%
        max-width: 800px
        max-height: 333px
        padding: 1rem 2rem
        text-align: center
        text-transform: none
        line-height: 1.25
        text-shadow: 2px 2px 10px rgb(0 0 0 / 15%), 0 6px 18px rgb(255 255 255 / 0%)
        opacity: 0
        z-index: 90
    .result
        flex-direction: column
        .progress
            width: 0%
            height: 6px
            margin: 2.5rem auto 0 auto
            background-color: white
    .fact
        flex-direction: column
        // text-shadow: 2px 8px 12px rgb(0 0 0 / 75%), 0 6px 120px rgb(255 255 255 / 75%)
        h4
            font-size: 2.5rem
            margin: 0.5rem 0
            border-bottom: 2px solid
        h1
            @include x-font
            padding: 1rem 0rem 0 0rem
            font-size: 2rem
            text-transform: none
            line-height: 1.2

// .category-1
//     .option
//         span:nth-child(1)
//             color: $x-yellow
//     .progress
//         background-color: $x-yellow
// .category-2
//     .option
//         span:nth-child(1)
//             color: $x-green
//     .progress
//         background-color: $x-green
// .category-3
//     .option
//         span:nth-child(1)
//             color: $x-orange
//     .progress
//         background-color: $x-orange
// .category-4
//     .option
//         span:nth-child(1)
//             color: $x-blue
//     .progress
//         background-color: $x-blue

// .question-module
//     @media (max-height: 800px)
//         font-size: 1.3rem
//     @media (max-height: 700px)
//         font-size: 1.2rem
//     @media (max-height: 600px)
//         font-size: 1rem
//     @media (max-width: 700px)
//         font-size: 1.4rem
//     @media (max-width: 600px)
//         font-size: 1rem
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .question-module
        width: 45%
        font-size: 2rem
        .questions
            .options
                .option
                    font-size: 2rem
                    span:nth-child(1)
                        height: 50px
</style>
