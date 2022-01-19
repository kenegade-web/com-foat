<template lang='pug'>
  .question-wrap.max-w-6xl.mx-auto.z-30(class="w-3/4")
    label.float-left.text-left.text-yellow-400.w-full Question {{questionNumber}}
    h1.text-left.leading-normal  {{ currentQuestion.text }}
</template>

<script>
import { mapState } from 'vuex'
import gsap from 'gsap'
export default {
    mounted() {
        this.$store.dispatch('handleQuestion')
         gsap.from(
          '.question-wrap',
            { opacity: 0, marginTop: '50vh', delay: .25, duration: 1 }
        )
    },
    computed: {
        ...mapState([
            'currentQuestion',
            'questionNumber',
            'randomIndex',
            'usedIndexes',
        ]),
    }

}
</script>
<style lang='sass' scoped>
label
  margin-bottom: 2.5rem
  font-size: 3.75rem
  line-height: 1
h1
  font-size: 3rem
.question-wrap
  margin-top: 8rem

@media (max-width: 1280px) and (max-height: 720px)
.question-wrap
  margin-top: 4rem

@media (max-height: 650px)
  label
    margin-bottom: 2.5rem
    font-size: 1.75rem
    line-height: 1
  h1
    font-size: 1.1rem
    line-height: 1
  .question-wrap
    margin-top: 2rem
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
@media (max-height: 376px)
  label
    margin-bottom: 2.5rem
    font-size: 1.75rem
    line-height: 1
  h1
    font-size: 1.1rem
    line-height: 1
  .question-wrap
    margin-top: 2rem
</style>
