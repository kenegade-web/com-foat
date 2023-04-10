<template lang="pug">
#wheel-wrap.wheel-module
  include ../../assets/pug/index
  +wheel#wheel
  +wheelBase
</template>
<script>
import { mapState } from 'vuex'
export default {
  data() {
    return {

    }
  },
  computed: {
    ...mapState([''])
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
    max-width: 700px
    max-height: 700px
    left: 50%
    background-size: contain
    .wheel, .wheel-center, .wheel-base
      position: absolute
      z-index: 2
    .wheel-base
      z-index: 1
    // .wheel
    //   position: relative
    //   background: url(/img/the-wheel-temp.png)
    //   height: 750px
    //   width: 750px
    //   background-size: contain
    //   border-radius: 100%


</style>
