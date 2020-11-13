<template>
    <div
      class="frame md:overflow-hidden relative flex flex-col flex-wrap mx-auto my-0 text-white"  ref="frame" :class="{ hidden: this.$parent.gameHidden }"
    >      
      <ScreensLoading v-if="roundNew" class="animated fadeIn z-50"/>
      <div class="text-center" v-if="!answers"> The questions could not be loaded </div>
      <!--<UiRoundEndOverlay class="z-30" :class="{'bounceOut slow': this.roundTransition}" v-if="roundEnd"/>-->
      <!--<UiGameStartCountdown v-if="!playing"/>-->
      <div class="animated fadeIn z-10" v-if="roundEnd">
        <div class="absolute w-full h-full opacity-50 transition-opacity transition-colors" :class="{'opacity-100 bg-gray-100': this.roundTransition, 'bg-gray-800':!this.roundTransition}" style="transition-duration:1s" ></div>
      </div>
      <div class="mx-auto" v-if="answers">
        <div class="p-6 md:p-4 bg-red text-center flex justify-center">
          <h3> {{ question.copy }} </h3>
        </div>
        <div class="bg-white">
          <img class="w-full m-auto show-splash px-4 py-6 md:py-2" :src="question.file" >
        </div>
        <div class="bg-white px-4 flex flex-col h-full">
          <ul id="options text-lg lg:text-md flex flex-col">
            <li class="my-4 lg:my-2 bg-black text-center flex-1" v-for="answer in answers" :key="answer.id">
              <button :id="answer.id" :value="answer.value" @click="selectAnswer" class="text-center px-2 py-4 md:py-2"> {{ answer.copy }} </button>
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
          }
        }
    }
</script>

<style lang="scss" scoped>
  #options li :first {
    margin-top: 0 !important;
  }
    @media screen and (max-height:800px) {
      #options li {
        padding: 0;
        font-size: 16px !important;
      }
    }

    @media screen and (min-height:800px) {
      #options li {
        padding: 1rem;
        font-size: 24px !important;
      }
    }
</style>
