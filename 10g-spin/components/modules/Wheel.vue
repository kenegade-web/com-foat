<template lang="pug">
#wheel-wrap.wheel-module
  include ../../assets/pug/index
  +wedge
  +wheel
  +wheelBase
  +wheelArrow
</template>
<script>
import { mapState } from 'vuex'
export default {
  data() {
    return {

    }
  },
  computed: {
    ...mapState(['view'])
  },

  methods: {

  }
}
</script>
<style lang="sass">
  .wheel-module
    position: absolute
    width: 100%
    height: 100%
    background-size: contain
    #wheel, #wheel-base
      position: absolute
      left: 0
      z-index: 2
    #wheel-base
      z-index: 1
    #wedge
      position: absolute
      z-index: 3
    #wheel-arrow
      position: absolute
      z-index: 10
    // .wheel
    //   position: relative
    //   background: url(/img/the-wheel-temp.png)
    //   height: 750px
    //   width: 750px
    //   background-size: contain
    //   border-radius: 100%


</style>
