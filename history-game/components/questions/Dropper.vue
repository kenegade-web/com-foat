<template lang='pug'>
  .question-wrap.max-w-5xl.mx-auto.z-30.-mt-24(class="w-3/4")
    h1.text-left.mb-3  {{ currentQuestion.text }}
    .options#options.justify-around
      .option.pt-2(
        :class="[currentCategory, {' frozen' : freeze,  'pt-8 text-1xl' : currentCategory === 'category-2'}]",
        v-for='(option, id) in currentQuestion.options',
        :ref='`option`+id',
        :data-optionPos='id',
        @click='handleAnswer($event)')
        span(v-html="option")
    .holders.flex
      .holder-left
      .holder-right
    Timer(v-if='!timesUp').mt-4

</template>

<script>
import gsap from 'gsap'
import { mapState } from 'vuex'
export default {
    mounted() {
      this.$nextTick(()=>{
        this.options = Array.prototype.slice.call( document.getElementById('options').children )
        this.$store.commit('toggleTimesUp')
        this.optionChecker = setInterval(() => {
          this.watchAnswers()
        }, 700);
      })
    },
    computed: {
        ...mapState([
            'currentCategory',
            'currentQuestion',
            'questionNumber',
            'questionNumber',
            'showResponse',
            'timesUp',
            'timesUp',
            'freeze'
        ])

    },
    data(){
      return {
        transitions:[
          18,
          17,
          16,
          15
        ],
        options:[],
        timerSetting:30,
        optionChecker:Object,
        failSafe:Object
      }
    },
    methods:{
      goFlippers(){
        gsap.to(
                '.holder-left',
                { rotation: '90deg', transformOrigin: '0% 11%', duration: .5, ease:'power2.inOut'},
            )
        gsap.to(
                '.holder-right',
                { rotation: '-90deg', transformOrigin: '100% 14%', duration: .5, ease:'power2.inOut'},
            )
        this.transitions = this.$arrayShuffle.shuffle(this.transitions)
        setTimeout(()=>{
          this.dropAnswers()
          this.setFailSafe()
        }, 500)
      },
      dropAnswers(){
        this.options.forEach((value, index)=>{
          gsap.to(
                value,
                { top: '100vh', duration: this.transitions[index], ease:'none'},
            )
        })
      },
      speedAnswers(){
          this.transitions = this.transitions.map((val)=>{return val/4})
          this.options.forEach((value, index)=>{
           gsap.killTweensOf(value)
          })
          this.dropAnswers()
      },
      handleAnswer(event) {
            const el = event.target
            const selection = el.dataset.optionpos
            const selectionIndex = this.options.indexOf(el)
            // // // Correct
            if (selection == this.currentQuestion.correct) {
              // disable button
                this.$store.commit('toggleOptions')
                this.$store.commit('toggleFreeze')
                this.$store.commit('correctAnswer')

                clearInterval(this.optionChecker)
                clearTimeout(this.failSafe)

                this.$store.commit('GA_DATAPUSH', {
                  question: this.currentQuestion.text,
                  choice: this.currentQuestion.options[selection],
                  value: 1
                })
            }

            // // // // Incorrect
            if (selection != this.currentQuestion.correct) {
              this.options.splice(selectionIndex, 1)
              gsap.to(
                el,
                { top: '100vh', duration: .5, ease:'none', onComplete:(()=>{
                   gsap.killTweensOf(el)
                })},
              )
              this.speedAnswers()
               this.$store.commit('GA_DATAPUSH', {
                  question: this.currentQuestion.text,
                  choice: this.currentQuestion.options[selection],
                  value: 0
                })
            }
        },
        handleFail(){
          clearInterval(this.optionChecker)
          clearTimeout(this.failSafe)
          this.$store.commit('incorrectAnswer')
          this.$store.commit('toggleOptions')
          // this.$store.commit('handleProgress')
          this.$store.commit('toggleFreeze')
        },
        watchAnswers(){
          let optionTop = this.options[0].offsetTop+122
          const windowHeight = window.innerHeight
          console.log (optionTop + " : " + windowHeight)
          Math.round(optionTop) > windowHeight
          ? this.handleFail() : null
        },
        setFailSafe(){
          this.failSafe = setTimeout(() => {
            this.handleFail()
            console.log('failsafe triggered');
          }, 18000);
        }
    },
    watch:{
      timesUp:function(val){
        val ? (this.goFlippers(), this.$store.commit('toggleFreeze')) : null
      },
    }

}
</script>

<style lang='sass' scoped>
h1
  font-size: 1.875rem
  line-height: 2.25rem
.question-wrap
  z-index:100
.options
    display: flex
    flex-flow: row wrap
    z-index: 100
    margin-bottom: 5px
    > .option
        display: flex
        justify-content: space-around
        font-size: 1.5rem
        position: relative
        top:0
        align-items: center
        width: 25%
        height: 100%
        min-height: 122px
        cursor: pointer
        &.frozen
          pointer-events: none
        span
            @include type-font-bold
            padding-right: 5px
            padding-left: 5px
            text-align: center
            align-items: center
            line-height: 1.2
            width: 100%
            z-index: 12
            pointer-events: none
            .category-1 &
              color: white
            .category-2 &
              @include x-font
              color: white
              font-size: 1.5rem
            .category-3 &
              font-weight: bold
              // text-transform: uppercase
              @include x-font
              font-size: 1.5rem
              line-height: 1.1
              letter-spacing: 1px
        &.category-1
          background: url('~assets/img/black-history.png')
          background-size: contain
          background-repeat: no-repeat
          background-position: center
          color: white
        &.category-2
          background: url('~assets/img/olympic-podium-bg.png')
          background-size: contain
          background-repeat: no-repeat
          background-position: center
          color: white
        &.category-3
          background: url('~assets/img/broadcast.png')
          background-size: contain
          background-repeat: no-repeat
          background-position: center
          color: white
.holders
  width: 100%
  .holder-left,.holder-right
    background: url(~assets/img/pinball-bumper-l.svg)
    min-height: 3vw
    width: 50%
    background-size: contain
    background-repeat: no-repeat
    background-position: left
  .holder-right
    background-image: url(~assets/img/pinball-bumper-r.svg)
    background-position: right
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
@media (max-height: 800px)
h1
  font-size: 1.575rem
  line-height: 2rem
.options
    > .option
        font-size: 1.3rem

</style>
