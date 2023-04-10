<template lang="pug">
#wheel-wrap.wheel-wrap
  #wheel.wheel &nbsp;
</template>
<script>
import { mapState } from 'vuex'
export default {
  data() {
    return{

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
  .wheel-wrap
    position: absolute
    left: 50%
    background: url(/img/wheel-bg.png)
    background-size: contain
    .wheel
      position: relative
      background: url(/img/the-wheel-temp.png)
      height: 750px
      width: 750px
      background-size: contain
      border-radius: 100%

</style>
