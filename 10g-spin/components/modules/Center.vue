<template lang='pug'>
#wheel-center.center-module
    include ../../assets/pug/index
    +wheelCenter
    +wheelArrow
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
    z-index: 100
    #wheel-arrow
        position: absolute
        top: 0
</style>
