<template>
  <div class="w-full max-w-screen h-full relative" :class="{'my-auto':this.gameState == 'intro' || this.gameState == 'outro'}">
    <div>
      <ScreensIntroOutro class="animated fadeIn" v-if="this.gameState == 'intro' || this.gameState == 'outro'"/>
      <ScreensGameScreen class="animated fadeInDown" v-else/>
    </div>
    <!-- <audio ref="bgmusic" :src="require('@/static/sfx/Underscore_05.mp3')" controls loop></audio> -->
  </div>
</template>

<script>
export default {

  async asyncData({ $content }) {
   try{
      const questionData = await $content('').only(['questionBank', 'results']).fetch()
      return { questionData }
    } catch(err){
        console.log(err)
    }
  },
  mounted(){
    // if (this.questionData[0].loadingBank){
    //   this.payload.loadingData = this.questionData[0].loadingBank
    // }else {
    //   this.payload.loadingData = "ERROR"
    // }
    this.dataBank = this.questionData
    this.payload.questionData = this.questionData[0].questionBank
    this.payload.results = this.questionData[1].results
    this.$store.dispatch('game/getQuestions', this.payload)
    // this.$refs.bgmusic.play();
    
  },
  data(){
    return{
        miles:0,
        payload:{},
        dataBank:Object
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


