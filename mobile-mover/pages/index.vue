<template lang="pug">
main
  include ../assets/pug/index
  Main
</template>
<script>
  export default {
  mounted() {
      this.$store.commit('handleEventId')
    }
  }
</script>