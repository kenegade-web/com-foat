<template lang='pug'>
  .question-wrap.mx-auto.z-30.-mt-24(class="w-3/4")
    h1.text-left.text-2xl  {{ currentQuestion.text }}
    .options.justify-around
      .option.pt-5(:class="currentCategory", v-for='(option, id) in currentQuestion.options', :ref='`option`+id')
        span {{ option }}
    .holders.flex
      .holder-left
      .holder-right

</template>

<script>
import gsap from 'gsap'
import { mapState } from 'vuex'
export default {
    mounted() {
        this.$store.dispatch('handleQuestion')
    },
    computed: {
        ...mapState([
            'currentCategory',
            'currentQuestion',
            'questionNumber',
        ]),
    },
    data(){
      return {
        transitions:[
          18,
          17,
          16.5,
          18.5
        ],
        options:{
          el1:Object,
          el2:Object,
          el3:Object,
          el4:Object,
        }
      }
    },
    methods:{
      goFlippers(){
        gsap.to(
                '.holder-left',
                { rotation: '90deg', transformOrigin: '3% 26%', duration: .5, ease:'power2.inOut'},
            )
        gsap.to(
                '.holder-right',
                { rotation: '-90deg', transformOrigin: '96% 50%', duration: .5, ease:'power2.inOut'},
            )
      },
      dropAnswers(){
          gsap.to(
                this.$refs.option0[0],
                { top: '100vh', duration: this.transitions[0], ease:'none'},
            )
          gsap.to(
                this.$refs.option1[0],
                { top: '100vh', duration: this.transitions[1], ease:'none'},
            )
          gsap.to(
                this.$refs.option2[0],
                { top: '100vh', duration: this.transitions[2], ease:'none'},
            )
          gsap.to(
                this.$refs.option3[0],
                { top: '100vh', duration: this.transitions[3], ease:'none'},
            )
          // this.el1 = this.$refs.option0[0]
          // this.el1.style.transition = this.transitions[0] + 's ease-in'
          // this.el1.style.top = '100vh'
          // this.el2 = this.$refs.option1[0]
          // this.el2.style.transition = this.transitions[1] + 's ease-in'
          // this.el2.style.top = '100vh'
          // this.el3 = this.$refs.option2[0]
          // this.el3.style.transition = this.transitions[2] + 's ease-in'
          // this.el3.style.top = '100vh'
          // this.el4 = this.$refs.option3[0]
          // this.el4.style.transition = this.transitions[3] + 's ease-in'
          // this.el4.style.top = '100vh'
      },
      speedAnswers(){
          this.transitions = this.transitions.map((val)=>{return val/4})
          this.dropAnswers()
      }
    }

}
</script>

<style lang='sass' scoped>
.options
    display: flex
    flex-flow: row wrap
    z-index: 100
    > .option
        display: flex
        justify-content: space-around
        font-size: 1.5rem
        position: relative
        top:0
        align-items: center
        width: 22%
        height: 100%
        min-height: 122px
        span
            text-align: center
            align-items: center
            line-height: 1.2
            width: 100%
            z-index: 12
            .category-1 &
              color: black
        &.category-1
          background: url('/img/toy-box-bg.png')
          background-size: contain
          background-repeat: no-repeat
          color: black
.holders
  width: 108%
  margin-left: -4%
  .holder-left,.holder-right
    background: url(/img/pinball-bumper-l.svg)
    min-height: 49px
    width: 50%
    background-size: contain
    background-repeat: no-repeat
  .holder-right
    background-image: url(/img/pinball-bumper-r.svg)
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

</style>
