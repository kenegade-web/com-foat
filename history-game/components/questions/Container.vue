<template lang='pug'>
.question-screen.max-w-6xl(:class='currentCategory')
    .top
        h2.ml-24.text-left.text-white.capitalize(v-show='!showOptions && !showResponse') {{ questions[currentCategory].title }}
    .bottom
        img(src='img/history-logo.svg', class="history-logo absolute", style={maxWidth:'100px'})
        QuestionsOverlayResponse(v-if='!showOptions && showResponse')
        QuestionsOverlayQuestion(v-if='!showOptions && !showResponse')
        .background
        QuestionsDropper(v-if='showOptions')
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
    mounted(){
      gsap.fromTo(
          '.question-screen',
          { opacity: 0, marginTop: '50vh' },
          { opacity: 1, marginTop: 0, delay: .25, duration: 1 }
      )
    },
    // updated: function () {

    // },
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
            'showOptions',
            'categories',
        ]),
    },
  }
</script>

<style lang='sass' scoped>
.question-screen
    @include flex-center
    width: 100%
    height: 100%
    .screen
        @include full
        background-image: url('~/assets/img/black-history-bg.jpg')
        background-size: cover
        background-position: center
        &.category-1
            background-image: url('~/assets/img/black-history-bg.jpg')
        &.category-2
            background-image: url('~/assets/img/olympics-bg.jpg')
        &.category-3
            background-image: url('~/assets/img/broadcast-bg.jpg')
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
        .history-logo
            bottom: 0
            left: 0
            width:75px
            margin-left: 15px
            margin-bottom: 15px
            z-index: 50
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
            opacity: .5
            z-index: 1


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
@media (max-height: 376px)
   .question-screen
        .top
            h1
                height: auto
                line-height: 0.85
            h2
              font-size: 1.3rem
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
            .history-logo
              top: 0
              left: 0
              width:75px
              margin-left: 15px
              margin-top: 15px

</style>
