<template lang='pug'>
#app
  p works!
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
  computed: { ...mapGetters({}), ...mapState([]) }
}
</script>

<style lang='sass'>
#app
  font-family: Avenir, Helvetica, Arial, sans-serif
  -webkit-font-smoothing: antialiased
  -moz-osx-font-smoothing: grayscale
  text-align: center
  color: #2c3e50
  margin-top: 60px
</style>