<template>
    <div
      class="relative flex flex-col flex-wrap mx-auto my-0 text-white"  ref="frame" :class="{ hidden: this.$parent.gameHidden }"
    >      
      <div class="text-center" v-if="!answers"> The questions could not be loaded </div>
      <div class="animated fadeIn z-10" v-if="roundEnd">
        <div class="absolute w-full h-full opacity-50 transition-opacity transition-colors" :class="{'opacity-100 bg-gray-100': this.roundTransition, 'bg-gray-800':!this.roundTransition}" style="transition-duration:1s" ></div>
      </div>
      <div class="mx-auto bg-white max-w-lg h-screen" v-if="answers">
        <div class="p-6 md:px-10 md:py-12 bg-red text-center flex justify-center" style="height:20%;">
          <h3> {{ question.copy }} </h3>
        </div>
        <div class="bg-white" style="height:30%;">
          <img class="w-full m-auto show-splash px-4 py-6 md:py-2" :src="question.file" >
        </div>
        <div class="bg-white px-4 flex flex-col" style="height:50%;">
          <ul id="options" class="text-lg mt-2 flex-col">
            <li class="my-4 lg:my-2 bg-black text-center option flex-1 cursor-pointer " @click="selectAnswer" v-for="answer in answers" :key="answer.id" :id="answer.id" :value="answer.value">
      {{ answer.copy }} 
            </li>
          </ul>
        </div>
      </div>
    </div>
    
</template>
<script>
    export default {
        props:{
        },
        data () {
           return { 
             roundTransition: false,
             componentKey: 0,
            }
        },
        computed:{
          playing(){
            return this.$store.state.game.playing
          },
          error(){
            return this.$store.state.game.error
          },
          roundEnd(){
            return this.$store.state.game.gameState == 'roundEnd'
          },
          roundNew(){
            return this.$store.state.game.gameState == 'roundNew'
          },
          gameEnd(){
            return this.$store.state.game.gameState == 'gameEnd'
          },
          roundSuccess(){
            return this.$store.state.game.roundSuccess
          },
          currentQuestion(){
            return this.$store.state.game.currentQuestion
          },
          question() {
            return this.$store.state.game.questionBank[this.$store.state.game.currentQuestion]
          },
          answers(){
            return this.$store.state.game.questionBank[this.$store.state.game.currentQuestion].answers
          },
        },
        watch:{
          currentQuestion:function(){
            this.componentKey += 1;
            console.log('rerender - frame')
            this.roundTransition = false
              //this.$forceUpdate();
              // this.reRenderPhoto()
          }

        },
        methods:{
          // frameTopOffset(){
          //   // 2*this.$refs.frame.offsetTop;
          //   this.$store.commit('game/ERROR_SET_FRAMETOP', (this.$refs.frame.offsetTop))
          //   // this.$store.state.game.frameTop = 2*this.$refs.frame.offsetTop;
          // },
          selectAnswer(){
            this.$store.dispatch('game/questionClick', {id: event.currentTarget.id, value: event.currentTarget.value})
          }
        }
    }
</script>

<style lang="scss" scoped>
  @media screen and (min-height:600px){
      .option{
        font-size: 1.5rem;
        padding-top: .5rem;
        padding-bottom:.5rem;
      }
  }
   @media screen and (min-height:850px){
      .option{
        font-size: 1.5rem;
        padding-top: 1rem;
        padding-bottom:1rem;
      }
  }
</style>
