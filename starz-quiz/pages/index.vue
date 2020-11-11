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
      const questionData = await $content('').only(['questionBank', 'loadingBank']).fetch()
      console.log(questionData)
      return { questionData }
    } catch(err){
        console.log(err)
    }
  },
  mounted(){
    console.log(this.payload)
    if (this.questionData[0].loadingBank){
      this.payload.loadingData = this.questionData[0].loadingBank
    }else {
      this.payload.loadingData = "ERROR"
    }
    if (this.payload.questionData){
      this.payload.questionData = this.questionData[1].questionBank
    }else{
      this.payload.questionData = "The questions could not be loaded."
    }
    this.$store.dispatch('game/getQuestions', this.payload)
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


