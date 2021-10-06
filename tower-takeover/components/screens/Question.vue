<template lang='pug'>
  div.w-full
    div(class="question w-11/12 mx-auto")
      h1.text-2xl.text-white(v-html="currentQuestion.text")
      .button-wrap.grid.grid-cols-2.grid-flow-col-dense.text-2xl(:class="{'grid-rows-2':currentQuestion.options !== undefined && currentQuestion.options.length>2}")
        div(
            v-for='(option, id) in currentQuestion.options',
            :id='id'
        ).flex.text-white
          span(v-html="letterArray[id]" class="w-1/6")
          span(v-html="option" class="w-5/6 text-left")
    .buttons-wrap.py-12.bg-gray-500
      .flex.w-full.justify-around
        button(
              v-for='(option, id) in currentQuestion.options',
              :id='id'
              @click='handleAnswer'
          ).flex.text-white.bg-gray-700.w-32.rounded.border.cursor-pointer
            span(v-html="letterArray[id]" class="w-1/6 mx-auto text-2xl")
</template>

<script>
import gsap from 'gsap'
export default {
     data(){
      return{
        letterArray:['A','B','C','D']
      }
     },
    methods: {
        handleAnswer(event){
          const el = event.currentTarget
          const index = [...el.parentElement.children].indexOf(el)
          index == this.currentQuestion.correct ? this.correctAnswer(el) : this.incorrectAnswer(el)
        },
        correctAnswer(el){
          el.classList.add('correct')
          // this.$store.dispatch('game/handleAnswer', 'correct')
        },
        incorrectAnswer(el){
          el.classList.add('incorrect')
          // this.$store.dispatch('game/handleAnswer', 'correct')
        }
    },
    computed: {
      currentQuestion(){
        return this.$store.state.game.currentQuestion
      },
      currentCategory(){
        return this.$store.state.game.currentCategory
      }
     },
}
</script>

<style lang='sass' scoped>
.intro-screen
    position: relative
    width: 100%
    height: 100%
.view-1, .view-2
    display: grid
    grid-template-columns: 1.5fr 1fr 1fr 1fr 1.5fr
    grid-template-rows: 1fr 1fr 1.5fr 1fr
    width: 100%
    height: 100vh
    .center
        position: relative
        grid-area: 1 / 2 / 3 / 5
        background: lighten($tt-gray, 10)
        .screen-shdw
            position: absolute
            width: 100%
            height: 100%
            background-image: url('~assets/img/screen-shadow.png')
            background-size: 100% 100%
        .screen-grid
            position: absolute
            width: 100%
            height: 100%
            background-image: url('~assets/img/screen-grid-dark.png')
            background-size: 65%
        .screen-glow
            position: absolute
            width: 100%
            height: 98%
            top: 2%
            outline: 14px solid #222
            filter: url(#glow2)
            animation: glowFade2 4s infinite
    .bottom
        grid-area: 3 / 1 / 5 / 6
        background-image: url('~assets/img/bg-stage.png')
        background-size: cover
        button
            border: 2px solid $tt-white
            border-radius: 50px
            padding: 1rem 2.5rem 0.8rem 2.5rem
            z-index: 4
    .crowd
        position: absolute
        width: 100%
        height: 100%
        background-image: url('~assets/img/crowd-far.png')
        background-size: 100%
        background-repeat: no-repeat
        background-position: bottom
        z-index: 2
    .left
        grid-area: 1 / 1 / 3 / 2
        background: lighten($tt-gray, 2)
    .right
        grid-area: 1 / 5 / 3 / 6
        background: lighten($tt-gray, 2)
    .left,.right
        position: relative
        background-image: url('~assets/img/bg-blue.jpg')
        background-size: cover
        background-position: 51% 0
        border: 8px solid rgb(0 0 0 / 50%)
        border-top: 0
        border-bottom: 0
        &:after
            content: ''
            position: absolute
            width: 100%
            height: 100%
            background-image: url('~assets/img/bg-blue-glow.png')
            background-size: cover
            background-position: 51% 0
            filter: url(#glow2)
            animation: glowFade3 4s infinite
    > div
        @include flex-center
.view-2
    @include screen-grid
    .crowd
        background-image: url('~assets/img/crowd-close.png')
#beams-glow
    position: absolute
    height: 100%
    filter: url(#glow)
    animation: glowFade 4s infinite
    svg
        fill: #ffaa00
#beams-shape
    position: absolute
    height: 100%
    svg
        fill: $x-yellow
#tower-glow
    position: absolute
    height: 100%
    filter: url(#glow2)
    opacity: 0.35
    svg
        fill: $tt-white
#tower-shape
    position: absolute
    height: 100%
    svg
        fill: $tt-white
.correct
    animation-name: correct
    // animation-duration: 1s
.incorrect
    animation-name: incorrect
    // animation-duration: 1s
</style>
