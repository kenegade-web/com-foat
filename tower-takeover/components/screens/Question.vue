<template lang='pug'>
.question-screen(:class='currentCategory')
    #border
    .top
        .background
            h2(v-show='!showInfo') Category
            h1(v-show='!showInfo') {{ questions[currentCategory].title }}
    .bottom
        .background
        transition(name='fade')
            .response(v-if='showResponse')
                span
                    h3 {{ currentQuestion.result }}
            .options(v-else)
                .question {{ currentQuestion.text }}
                .option(v-for='(option, id) in currentQuestion.options')
                    span(:id='`id-${id}`') {{ data.letterArray[id] }}
                    span {{ option }}
    transition(name='fade')
        Meter(v-show='loaded')
    .screen(:class='currentCategory')
</template>

<script>
import gsap from 'gsap'
import { mapState } from 'vuex'
export default {
    mounted() {
        this.$store.dispatch('handleQuestion')
        this.fixButtonColor()
    },
    data() {
        return {
            loaded: false,
        }
    },
    updated: function () {
        this.$nextTick(function () {
            setTimeout(() => {
                this.loaded = true
            }, 1000)
        })
    },
    computed: {
        ...mapState([
            'data',
            'view',
            'currentCategory',
            'currentQuestion',
            'questions',
            'showResponse',
            'showInfo',
            'categories',
            'colors',
        ]),
    },
    methods: {
        fixButtonColor() {
            console.log('works!!')
            const categories = this.categories
            const colors = this.colors
            categories.forEach((category, i) => {
                gsap.set(`.${category}.letter button`, {
                    borderColor: colors[i],
                    color: '#fdfff5',
                })
            })
        },
    },
}
</script>

<style lang='sass' scoped>
.question-screen
    @include flex-center
    width: 100%
    height: 100%
    #border
        &:before
            content: ''
            @include full
            border: 2px solid rgb(255 255 255 / 0.85)
            top: 0
            left: 0
            z-index: 11
        &:after
            content: ''
            @include full
            border: 2px solid
            top: 0
            left: 0
            z-index: 12
            filter: url(#glow2)
        &.correct
            &:before, &:after
                animation: correct 2s ease infinite
        &.incorrect
            &:before, &:after
                animation: incorrect 2s ease infinite
    .screen
        @include full
        background-image: url('~assets/img/screen-cat-1.jpg')
        background-size: cover
        &.category-1
            background-image: url('~assets/img/screen-cat-1.jpg')
        &.category-2
            background-image: url('~assets/img/screen-cat-2.jpg')
        &.category-3
            background-image: url('~assets/img/screen-cat-3.jpg')
        &.category-4
            background-image: url('~assets/img/screen-cat-4.jpg')
        &.category-5
            background-image: url('~assets/img/screen-cat-5.jpg')
    .top
        position: absolute
        display: flex
        flex-direction: column
        justify-content: center
        text-transform: uppercase
        text-shadow: 0 0 30px rgb(255 255 255 / 2%)
        height: 25%
        width: 100%
        top: 0
        h2
            font-family: 'XfinityBrownWeb Regular Web', sans-serif
            font-weight: 500
            font-size: 2rem
            height: 2rem
            z-index: 12
        h1
            font-size: 5rem
            height: 5.5rem
            z-index: 12
        .background
            @include full
            @include flex-center
            flex-direction: column
            background: transparentize($tt-white, 0.2)
            z-index: 2
    .bottom
        position: absolute
        width: 100%
        height: 75%
        bottom: 0
        display: flex
        align-items: center
        .question
            font-size: 2.5rem
            width: 100%
            text-align: left
            line-height: 1.2
            margin: 1rem 0
            padding-left: 3rem
            z-index: 12
            text-shadow: 0 0 30px rgb(255 255 255 / 35%)
        .options
            display: flex
            flex-flow: row wrap
            max-width: 90%
            max-height: 100%
            padding: 0 4rem
            z-index: 100
            > .option
                display: flex
                justify-content: space-around
                font-size: 2rem
                align-items: center
                text-align: left
                width: 50%
                height: 100%
                min-height: 135px
                span
                    padding-top: 8px
                span:first-child
                    @include flex-center
                    height: 80px
                    width: 80px
                    margin: 0 5%
                    font-size: 2.5rem
                    box-shadow: 0 0 50px 2px rgb(255 255 255 / 15%)
                    border: 6px solid transparent
                    z-index: 6
                    &.correct
                        animation: correct-bg 2s ease infinite
                    &.incorrect
                        animation: incorrect-bg 2s ease infinite
                span:last-child
                    display: flex
                    align-items: center
                    text-align: left
                    line-height: 1.2
                    width: 80%
                    z-index: 12
                    text-shadow: 0 0 50px rgb(0 13 40 / 25%)
        .response
            @include full
            @include flex-center
            z-index: 12
            span
                width: 70%
                h3
                    font-size: 2.5rem
                    line-height: 1.25
        .background
            @include full
            background: rgb(4 38 66 / 0.6)
            opacity: 0.7
            z-index: 1
.category-1
    @include currentColorQuestion($x-orange)
.category-2
    @include currentColorQuestion($x-red)
.category-3
    @include currentColorQuestion($x-purple)
.category-4
    @include currentColorQuestion($x-green)
.category-5
    @include currentColorQuestion($x-yellow)
@media (max-height: 850px)
    .question-screen .bottom
        .question
            font-size: 2rem
        .options > .option
            min-height: 100px
@media (max-height: 1200px)
    .inside-screen
        grid-template-columns: 0 4fr 0 !important
        grid-template-rows: 0 3fr 1fr !important
@media (max-width: 745px)
    .question-screen
        .top
            h1
                height: auto
                line-height: 0.85
            h2
                height: auto
        .bottom
            .question
                padding-left: 25px
            .options
                position: absolute
                top: 0
                padding: 0
                > .option
                    width: 100%
                    height: 100%
                    min-height: 80px
</style>
