<template>

  <div class="wrap">
    <UiAudioModule ref="audio" :audioTracks="this.audioTracks.audioTracks"/>
    <Overlay ref="overlay" @overlay-clicked="nextFrame" @reset="resetGame"></Overlay>
    <GameBoard  ref="gameboard" :model="gameModel" @showOverlay="nextMessage"  />
  </div>
</template>

<script>
export default {
  async fetch() {
      this.gameModel = await fetch(
        'model.json'
      ).then(res =>  res.json())
      this.audioTracks = await fetch(
      'audio.json'
    ).then(res =>  res.json())
  },
 mounted(){
    //this.$pacmanLoader.loadGame();
    //this.model = this.gameModel
 },
  data(){
    return{
      gameModel:{},
      audioTracks:JSON,
    }
  },
  methods:{
    nextFrame(){
      // console.log('stage:'+this.stage)
      this.$refs.gameboard.game = true
      this.$refs.gameboard.pacman();
      setTimeout(() => {
        this.$refs.gameboard.countdown = true
        xurealEX.gameEventStart();
      }, 1000);
    },
    nextMessage(payload){
      this.$refs.gameboard.game = false
      this.$refs.overlay.showOverlay(payload)
    },
    resetGame(){
      this.$refs.gameboard.gameStage = 1
      this.$refs.gameboard.score = 0
      this.$refs.gameboard.lives = 3
      this.nextFrame()
    },
    playAudio(audioClip){
      this.$refs.audio.playAudio(audioClip)
    },
    killAudio(audioClip){
      this.$refs.audio.killAudio(audioClip)
    }
  }
}
</script>
