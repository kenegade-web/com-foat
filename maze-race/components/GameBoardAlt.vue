<template>
 <div class="space" id="app">
    <div class="arena">
      <div id="stages" class="stages" />
      <div ref="rules" id="rules">Monkeys</div>
    </div>
  </div>
</template>
<script>
export default {
  name: 'PacmanContainer',
  props: {
   
  },

  mounted() {
      this.$pacmanLoader.loadGame()
    this.$nextTick(() => {
      // get page's main container (for sizing)
      
    })
  }
}
</script>
