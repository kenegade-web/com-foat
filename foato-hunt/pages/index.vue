<template>
  <div class="w-full max-w-screen" :class="{'my-auto':this.gameState == 'intro' || this.gameState == 'outro'}">
    <div>
      <ScreensIntroOutro class="animated fadeIn" v-if="this.gameState == 'intro' || this.gameState == 'outro'"/>
      <ScreensGameScreen class="animated fadeInDown" v-else/>
    </div>
  </div>
</template>

<script>
export default {
  data(){
    return{
        miles:0,
    }
  },
    computed:{
      gameState(){
        return this.$store.state.game.gameState
      }
    }
    //  watch:{
    //    gameState:function(val){
    //      console.log(val)
    //      switch(val){
    //       case 'game':
    //         break
    //       case 'intro':
    //         break
    //       case 'roundEnd':
    //         break
    //       case 'endGame':
    //         break
    //      }
    //    }
     //}
}
</script>


