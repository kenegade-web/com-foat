<template lang="pug">
main
  include ../assets/pug/index
  Main
</template>
<script>
export default {
  middleware: ['password-protect'],
  mounted() {
    this.$store.commit('preloadImages',
      ['bg-room-1-backdrop-2.jpg'])
  }
}
</script>
