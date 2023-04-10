<template lang="pug">
.wheel-wrap
  .wheel &nbsp;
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
    .wheel
      position: relative
      background: linear-gradient(red, black)
      height: 700px
      width: 700px
      border-radius: 100%

</style>
