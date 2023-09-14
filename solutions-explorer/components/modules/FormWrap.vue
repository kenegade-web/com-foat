<template lang='pug'>
.form-module
  MinisForm
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
  computed: {
    ...mapState(['view', 'isTeam', 'isLeader']),
  },
}
</script>

<style lang='sass' scoped>
.form-module
    display: flex
    flex-direction: column
    position: relative
    width: 100%
    z-index: 1
</style>
