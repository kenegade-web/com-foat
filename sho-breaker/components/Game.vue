<template>
  <div :id="containerId" v-if="downloaded" />
  <div class="placeholder" v-else>Loading ...</div>
</template>

<script>

export default {
  name: "Game",
  data() {
    return {
      downloaded: false,
      gameInstance: null,
      containerId: "level-one",
    };
  },
  async mounted() {
    const game = await import(/* webpackChunkName: "game" */ "@/static/js/game");
    this.downloaded = true;
    this.$nextTick(() => {
      this.gameInstance = game.launch(this.containerId);
    });
  },
  destroyed() {
    this.gameInstance.destroy(false);
  },
  methods:{ 

  }
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.placeholder {
  font-size: 2rem;
  font-family: "Courier New", Courier, monospace;
  color: #fff;
  text-align: center;
}
</style>
