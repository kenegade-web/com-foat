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

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
  .wheel-module
    #wedge
      rotate: -90deg

</style>
