<template lang='pug'>
.question-screen(:class='currentCategory')
    .top
        h2.ml-24.text-left.text-white.capitalize(v-show='!showInfo') {{ questions[currentCategory].title }}
    .bottom
        img(src='/img/history-logo.svg', class="absolute bottom-0 left-0 ml-24 mb-24 z-10", style={maxWidth:'100px'})
        //- QuestionsOverlayQuestion
        .background
        transition(name='fade')
        QuestionsDropper
    .screen(:class='currentCategory')
</template>

<script>
import gsap from 'gsap'
import { mapState } from 'vuex'
export default {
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
            'questionNumber',
            'showResponse',
            'showInfo',
            'categories',
            'colors',
        ]),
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
        background-image: url('/img/toy-bg.jpg')
        background-size: cover
        &.category-1
            background-image: url('/img/toy-bg.jpg')
        &.category-2
            background-image: url('/img/screen-cat-2.jpg')
        &.category-3
            background-image: url('/img/screen-cat-3.jpg')
        &.category-4
            background-image: url('/img/screen-cat-4.jpg')
        &.category-5
            background-image: url('/img/screen-cat-5.jpg')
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
            color: white
        h1
            font-size: 5rem
            height: 5.5rem
            z-index: 12
        .background
            @include full
            z-index: 2
    .bottom
        position: absolute
        width: 100%
        height: 85%
        bottom: 0
        display: flex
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
            background: black
            opacity: 0.8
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
