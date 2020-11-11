<template>
    <div
      class="frame relative flex flex-col flex-wrap w-full lg:w-1/2 mx-auto my-0 text-white justify-evenly"  ref="frame" :class="{ hidden: this.$parent.gameHidden }"
    >      
      <ScreensLoading v-if="roundNew" class="animated fadeIn z-50"/>
      <div class="text-center" v-if="!answers"> The questions could not be loaded </div>
      <!--<UiRoundEndOverlay class="z-30" :class="{'bounceOut slow': this.roundTransition}" v-if="roundEnd"/>-->
      <!--<UiGameStartCountdown v-if="!playing"/>-->
      <div class="animated fadeIn z-10" v-if="roundEnd">
        <div class="absolute w-full h-full opacity-50 transition-opacity transition-colors" :class="{'opacity-100 bg-gray-100': this.roundTransition, 'bg-gray-800':!this.roundTransition}" style="transition-duration:1s" ></div>
      </div>
      <div class="mx-auto w-1/2" v-if="answers">
        <div class="bg-red text-center">
          <h3> {{ question.copy }} {{question.id}} </h3>
        </div>
        <div class="bg-white p-2">
          <img src="imgs/">
          <ul id="options">
            <li class="my-4 bg-black text-center" v-for="answer in answers" :key="answer.id">
              <button :id="answer.id" :value="answer.value" @click="selectAnswer" class="text-center px-4 py-2"> {{ answer.copy }} </button>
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
          frameTopOffset(){
            // 2*this.$refs.frame.offsetTop;
            this.$store.commit('game/ERROR_SET_FRAMETOP', (this.$refs.frame.offsetTop))
            // this.$store.state.game.frameTop = 2*this.$refs.frame.offsetTop;
          },
          selectAnswer(){
            this.$store.dispatch('game/questionClick', {id: event.currentTarget.id, value: event.currentTarget.value})
            console.log(this.$store.state.game.round)
            console.log(this.$store.state.game.questionBank.length)
          }
        }
    }
</script>
<style lang="scss" scoped>
  .frame{
    height:85vh;
    }
  @media screen and (min-height:400px) {
    height:80vh;
  }
</style>