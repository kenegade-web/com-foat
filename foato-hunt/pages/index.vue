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

  async asyncData({ $content }) {
   try{
      const photoData = await $content('').only(['photoBank', 'loadingBank']).fetch()
      return { photoData }
    } catch(err){
        console.log(err)
    }
  },
  mounted(){
    console.log(this.photoData[1].loadingBank)
    console.log(this.photoData[0].photoBank)
    this.payload.photoData = this.photoData[0].photoBank
    this.payload.loadingData = this.photoData[1].loadingBank
    this.$store.dispatch('game/getPhotos', this.payload)
  },
  data(){
    return{
        miles:0,
        payload:{}
    }
  },
    computed:{
      gameState(){
        return this.$store.state.game.gameState
      }
    },
    methods:{
      // async getPhotos:()=>{
      //   try{
      //     await $content('photobank', params).fetch()
      //       return { photoData }
      //   } catch(err){
      //       console.log(err)
      //   }
      // }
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


