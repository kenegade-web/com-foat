<template lang='pug'>
  .question-wrap.mx-auto.z-30.mt-32(class="w-3/4")
    label.float-left.mb-10.text-6xl.text-left.text-yellow-400.w-full Question {{questionNumber}}
    h1.text-left.text-5xl  {{ currentQuestion.text }}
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
            'currentQuestion',
            'questionNumber',
        ]),
    }

}
</script>

