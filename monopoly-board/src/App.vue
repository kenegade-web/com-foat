<template lang='pug'>
#app
  Board
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import Board from './components/Board'
export default {
  computed: { ...mapGetters({}), ...mapState([]) },
  components: {
    Board
  }
}
</script>

<style lang='sass'>
body
  background: #4226a8
</style>