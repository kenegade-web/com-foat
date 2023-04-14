<template>
  <Main :key="componentKey" />
</template>
<script>
import { mapState } from 'vuex'
export default {
  data() {
    return {
      rand: '',
      componentKey: 0
    }
  },
  created() {
    this.rand = Math.round(Math.random() * 1000)
    window.scrollTo(0, 1)
  },
  computed: { ...mapState(['restart']) },
  watch: {
    restart() {
      this.componentKey = !this.componentKey
    }
  }
}
</script>
