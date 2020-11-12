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
      const questionData = await $content('').only(['questionBank', 'loadingBank', 'results']).fetch()
      return { questionData }
    } catch(err){
        console.log(err)
    }
  },
  mounted(){
    if (this.questionData[0].loadingBank){
      this.payload.loadingData = this.questionData[0].loadingBank
    }else {
      this.payload.loadingData = "ERROR"
    }
    this.payload.questionData = this.questionData[1].questionBank
    this.payload.results = this.questionData[2].results
    console.log(this.payload)
    /*
    if (this.payload.questionData){
      this.payload.questionData = this.questionData[1].questionBank
    }else{
      this.payload.questionData = [{
            "id" : 0,
            "file": "imgs/q-1.png'",
            "copy": "Who is your favorite fictional character?",
            "answers": {
                "1": {
                    "id": 1,
                    "copy": "Buffy the Vampire Slayer",
                    "value": 1
                },
                "2": {
                    "id": 2,
                    "copy": "Cersei Lannister",
                    "value": 2
                },
                "3": {
                    "id": 3,
                    "copy": "Michael Corleone",
                    "value": 3
                },
                "4": {
                    "id": 4,
                    "copy": "Lex Luthor",
                    "value": 4
                },
                "5": {
                    "id": 5,
                    "copy": "Perry Mason",
                    "value": 5
                }
            }
        },
        {
            "id": 1,
            "file": "q-1",
            "copy": "What song would you choose for karaoke?",
            "answers": {
                "1": {
                    "id": 1,
                    "copy": "Buffy the Vampire Slayer",
                    "value": 1
                },
                "2": {
                    "id": 2,
                    "copy": "Cersei Lannister",
                    "value": 2
                },
                "3": {
                    "id": 3,
                    "copy": "Michael Corleone",
                    "value": 3
                },
                "4": {
                    "id": 4,
                    "copy": "Lex Luthor",
                    "value": 4
                },
                "5": {
                    "id": 5,
                    "copy": "Perry Mason",
                    "value": 5
                }
            }
        }
      ]
    }
    */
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


