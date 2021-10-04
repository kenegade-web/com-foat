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
      event:null,
      round: 1,
      forceRefresh:10
    };
  },
  async mounted() {
    const game = await import("@/static/js/game");
    this.downloaded = true;

    const urlString = window.location.search;
    const urlParams = new URLSearchParams(urlString)
    var roundParam = urlParams.get('round')

    this.$nextTick(() => {
      this.gameInstance = game.launch(this.containerId);
        xurealEX.gameEventStart();
        console.log('round:' + roundParam)
        this.round = roundParam !== null ? parseInt(roundParam) : 1
    });
  },
  created(){
    document.addEventListener('gameEvent', this.gameEvent, false);
  },
  destroyed() {
    this.gameInstance.destroy(false);
  },
  methods:{
    gameEvent(event){
      console.log(event.detail)
      switch(event.detail.name){
        case 'brickkHit':
          console.log('brickHit')
          break;
        case 'roundEnd':
          this.$emit('roundEnd')
          this.round = event.detail.round
          this.$parent.score = event.detail.score
          break
        case 'gameOver':
          this.$emit('gameOver')
          this.$parent.score = event.detail.score
          break
      }
    },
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
canvas{
  border-left:1px solid #444;
  border-right:1px solid #444;
}
#level-one>canvas {
  border:1px solid white;
}
</style>
