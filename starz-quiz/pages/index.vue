<template>
  <div class="w-full max-w-screen h-full relative" :class="{'my-auto':this.gameState == 'intro' || this.gameState == 'outro'}">
    <div>
      <ScreensIntroOutro class="animated fadeIn" v-if="this.gameState == 'intro' || this.gameState == 'outro'" style="background: #3F3E3E;"/>
      <ScreensGameScreen class="animated fadeInDown" v-else/>
      <UiAudioModule/>
    </div>

  </div>
</template>

<script>
export default {
   middleware: ['password-protect'],
  async asyncData({ $content }) {
   try{
      const questionData = await $content('').only(['questionBank', 'results']).fetch()
      return { questionData }
    } catch(err){
        console.log(err)
    }
  },
  mounted(){
    this.dataBank = this.questionData
    if(this.questionData[0].questionBank){

      this.payload.questionData = this.questionData[0].questionBank
      this.payload.results = this.questionData[1].results
    } else {
      this.payload.results = this.questionData[0].results
      this.payload.questionData = this.questionData[1].questionBank
    }
    this.$store.dispatch('game/getQuestions', this.payload)
   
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

    },
    methods:{
      
    }
}
</script>


