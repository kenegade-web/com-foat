<template>

  <div class="wrap">
    <Interstitial @stageChanged="nextFrame"/>
    <Overlay ref="overlay" @overlay-clicked="nextFrame"></Overlay>
    <GameBoard  :gameStage="stage" ref="gameboard" :model="gameModel" @showOverlay="nextMessage" />
  </div>
</template>

<script>

export default {
  async fetch() {
      this.gameModel = await fetch(
        '/model.json'
      ).then(res =>  res.json())
  },
 mounted(){
    //this.$pacmanLoader.loadGame();
    //this.model = this.gameModel

 },
  data(){
    return{
      stage :1,
      gameModel:{}
    }
  },
  methods:{
    nextFrame(){
      //console.log('stage:'+this.stage)
      this.$refs.gameboard.game = true
      this.$refs.gameboard.pacman();
      this.$nextTick(()=>{
        this.stage++
      })
    },
    nextMessage(){
      this.$refs.gameboard.game = false
      this.$refs.overlay.showOverlay()
    }
  }
}
</script>
