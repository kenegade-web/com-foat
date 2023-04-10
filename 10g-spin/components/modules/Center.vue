<template lang='pug'>
#wheel-center.center-module
    include ../../assets/pug/index
    +wheelCenter
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState([]) }
}
</script>

<style lang='sass' scoped>
  .center-module
    position: absolute
    width: 100%
    height: 100%
    max-width: 700px
    max-height: 700px
    left: 50%
    z-index: 100
    .wheel-center
      position: absolute
</style>
