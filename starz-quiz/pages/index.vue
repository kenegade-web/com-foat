<template>
  <div class="w-full max-w-screen relative" :class="{'my-auto':this.gameState == 'intro' || this.gameState == 'outro'}">
    <div>
      <ScreensIntroOutro class="animated fadeIn" v-if="this.gameState == 'intro' || this.gameState == 'outro'" />
      <ScreensGameScreen class="animated fadeInDown" v-else/>
      <UiAudioModule/>
    </div>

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
    // this.dataBank = this.questionData
    this.intersection(this.array1, this.array2)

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
      dataBank: Object,
      array1: [1, 3, 2],
      array2: [3, 4, 2]
    }
  },
    computed:{
      gameState(){
        return this.$store.state.game.gameState
      },

    },
    methods:{
      intersection(arrayA, arrayB) {
        let intersect = Object.keys(arrayA).filter(x => arrayB.includes(x))
        console.log('monkeys')
        console.table(intersect)
      },
      isArrayEqual(arrayA, arrayB) {

      },
      assertEqual(actual, expected) {
        if (isArrayEqual(actual, expected)) {
          console.log("Success!");
        } else {
          console.error("Oh no!", actual, "!==", expected);
        }
      }

    }
}
</script>


