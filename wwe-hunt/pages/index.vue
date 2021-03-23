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
      const photoData = await $content('photobank').only(['photoBank']).fetch()
      const loadingData = await $content('loadingbank').only(['loadingBank']).fetch()
      return { photoData, loadingData }
    } catch(err){
        console.log(err)
    }
  },
  mounted(){
    //console.log(this.photoData[1].loadingBank)
    //console.log(this.photoData[0].photoBank)
    this.payload.loadingData = this.loadingData.loadingBank
    this.payload.photoData = this.photoData.photoBank
    console.log('photo data:'+ this.payload.photoData)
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
      },
      differencesRemaining(){
       return  this.$store.state.game.differencesRemaining
      }
    },
    methods:{
    }
}
</script>


