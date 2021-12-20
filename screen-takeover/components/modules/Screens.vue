<template lang="pug">
.screens-module
    include ../../assets/pug/index
    +view('1')
    +view('2')
    +view('3')
    +view('4')
    +view('5')
    +view('6')
</template>

<script>
import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { animations } from '@/assets/js'
import { mapState, mapGetters } from 'vuex'
export default {
    mixins: [animations],
    mounted() {
        gsap.registerPlugin(CustomEase)
        this.screensIntro()
    },
    computed: { ...mapGetters({}), ...mapState([]) },
    methods: {

    },
}
</script>

<style lang="sass" scoped>
.screens-module
  position: relative
  top: 5vh
  .view
    width: 100%
    display: flex
    align-items: center
    justify-content: center

  .screen
    width: 100vh
    max-width: 900px
    position: absolute
    @media (max-width: 700px)
      width: 80vw
  .path
    fill: darken(#1d1e22, 4%)
    stroke: white
    stroke-width: 12px

  .glow
    filter: url(#blur)
</style>
