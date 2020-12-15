<template>
  <div class="w-100 background" :class="{ '': this.gameVersion == 'power', 'bg-gradient' : this.gameVersion == 'americangods'}">
    <div
      class="relative flex flex-col flex-wrap mx-auto my-0 text-white animated faster"  ref="frame" :class="{ hidden: this.$parent.gameHidden }"
    >      
      <div class="text-center" v-if="!answers"> The questions could not be loaded </div>
      <div class="animated fadeIn z-10" v-if="roundEnd">
        <div class="absolute w-full h-full opacity-50 transition-opacity transition-colors" :class="{'opacity-100 bg-gray-100': this.roundTransition, 'bg-gray-800':!this.roundTransition}" style="transition-duration:1s" ></div>
      </div>
      <div class="mx-auto bg-white h-screen" v-if="answers" style="max-width:690px; box-shadow: 0 0 32px #ffffff52">
        <div class="p-6 md:px-10 text-center flex justify-center" :class="{ 'bg-red': this.gameVersion == 'power', 'bg-purple' : this.gameVersion == 'americangods'}">
          <h3 class="w-3/4"> {{ question.copy }} </h3>
        </div>
        <div class="bg-white pt-4">
          <img class="w-full m-auto show-splash" :src="question.file" >
        </div>
        <div class="bg-white px-4 flex flex-col">
          <ul id="options" class="text-lg mt-2 flex flex-col md:flex-row md:flex-wrap justify-evenly ">
            <li :class="{'hover:bg-gray-800 cursor-pointer': clickable}" class="my-4 md:my-2 lg:my-2 bg-black text-center option-li border-4 md:w-1/2 px-2" @click="selectAnswer" v-for="answer in answers" :key="answer.id" :id="answer.id" :ref="'option-'+ answer.id" :value="answer.value">
            {{ answer.copy }} 
            </li>
          </ul>
        </div>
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
             clickable: true
            }
        },
        computed:{
          gameVersion(){
            return this.$store.state.game.gameVersion
          },
          currentQuestion(){
            return this.$store.state.game.currentQuestion
          },
          question() {
            return this.$store.state.game.questionBank[this.gameVersion][this.currentQuestion]
          },
          answers(){
            return this.$store.state.game.questionBank[this.gameVersion][this.currentQuestion].answers
          },
          roundEnd(){
            console.log(this.$store.state.game.questionBank[this.gameVersion].length)
            return this.$store.state.game.gameState == 'roundEnd'
          },
          outro(){
            return this.$store.state.game.gameState == 'outro'
          },
        },
        watch:{
          currentQuestion:function(){
            this.componentKey += 1;
            console.log('rerender - frame')
            this.roundTransition = false
          }

        },
        methods:{
          selectAnswer(e){
            if(this.clickable){
              let buttonId = e.currentTarget.id
              let payload = {id: event.currentTarget.id, value: event.currentTarget.value}
              this.$refs['option-'+buttonId][0].classList.add('active')
              this.$store.dispatch('game/audioPlay', 'button')

              setTimeout((e) => {
                this.$refs.frame.classList.add('fadeOut')
              }, 500);
                setTimeout((e) => {
                  this.$store.dispatch('game/questionClick', payload)         
                },1000);

                setTimeout((e) => {
                  window.scrollTo(0,0)
                    if (!this.outro){
                      this.clickable = true
                        this.$refs['option-'+buttonId][0].classList.remove('active')
                        this.$refs.frame.classList.add('fadeIn')
                        this.$refs.frame.classList.remove('fadeOut')
                    }
                }, 1800);
            }
            this.clickable = false
          }
          
        }
    }
</script>

<style lang="scss" scoped>

      .option-li{
        font-size: 1.3rem;
        padding-top: 1rem;
        padding-bottom:1rem;
        &.active{
          background:#5f5f5f;
        }
      }

</style>
