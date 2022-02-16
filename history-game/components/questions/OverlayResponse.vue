<template lang='pug'>
  .response-wrap.max-w-6xl.mx-auto.z-30.mt-32(class="w-3/4")
    label.float-left.mb-10.text-6xl.text-left.w-full.capitalize(:class='this.responseEval ? `text-green-400`:`text-red-600`') {{evalText}}
    h1.text-left.text-4xl.leading-snug(v-html='currentQuestion.result')
    //- a(:href='currentQuestion.link', target='_blank')
    //-   h4.text-left.mt-4.text-xl.leading-snug.text-yellow-400 Learn More
</template>

<script>
import gsap from 'gsap'
import { mapState } from 'vuex'
export default {
    mounted() {
         gsap.from(
          '.response-wrap',
            { opacity: 0, marginTop: '50vh', delay: .25, duration: 1 }
        )
    },
    computed: {
      ...mapState([
        'currentQuestion',
        'currentCategory',
        'responseEval'
      ]),
      evalText(){
        if(this.responseEval){
          return 'Correct!'
        } else {
          return 'Missed That One'
        }
      }
    }
}
</script>
<style lang='sass' scoped>
@media (max-height: 376px)
  .hud-screen
    height: 105px
    padding-bottom: 0px
    .tune-in
      font-size:1rem
      padding: 10px
      height:40px
    .button.main
        button
          width: 310px
          font-size: 1rem
@media (max-height: 800px)
  label
    margin-bottom: 2.5rem
    font-size: 2.75rem
    line-height: 1
  h1
    font-size: 2rem
    line-height: 1.4
  .question-wrap
    margin-top: 2rem
</style>

