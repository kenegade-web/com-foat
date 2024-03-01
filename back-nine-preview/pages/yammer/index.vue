<template lang="pug">
main
  include ../../assets/pug/index
  Main
</template>
<script>
export default {
  middleware: ['password-protect']
}
</script>
