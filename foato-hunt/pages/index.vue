<template>
  <div class="max-w-screen">
    <div>
      <ScreensGameScreen class="animated fadeInDown"/>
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
    },
     watch:{
       gameState:function(val){
         console.log(val)
         switch(val){
          case 'game':
            break
          case 'intro':
            break
          case 'roundEnd':
            break
          case 'endGame':
            break
         }
       }
     }
}
</script>


