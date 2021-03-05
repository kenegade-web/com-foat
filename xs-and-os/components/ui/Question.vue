<template>
  <div v-if="card" class="relative flex">
    <div style="height: 590px; width: 590px">
      <client-only>
        <vimeo-player
          v-if="vimeoId"
          ref="player"
          :player-width="vimeoDimensions"
          :player-height="vimeoDimensions"
          controls="false"
          :video-id="vimeoId"
          @ended="mode = 'answer'"
        />
      </client-only>
    </div>

    <div
      v-if="mode === 'statement'"
      class="flex absolute top-0 w-full h-full"
      style="width: 590px"
    >
      <div class="absolute bg-black w-full h-full opacity-75"></div>
      <div class="px-12 relative z-10 mx-auto my-auto">
        <div class="space-y-2 mt-5 text-2xl">
          <UiButton class="w-56 mx-auto" @click.native="mode = 'video'">
            PLAY
          </UiButton>
        </div>
      </div>
      
    </div>
     <div
      v-if="mode === 'loading'"
      class="flex absolute top-0 w-full h-full"
      style="width: 590px"
    >
      <div class="absolute bg-black w-full h-full opacity-75"></div>
      <div class="px-12 relative z-10 mx-auto my-auto">
        <div class="space-y-2 mt-5 text-2xl text-white animated bounce">
         LOADING
        </div>
      </div>
      
    </div>

    <div
      v-if="mode === 'answer'"
      class="flex absolute top-0 w-full h-full"
      style="width: 590px"
    >
      <div class="absolute bg-black w-full h-full opacity-75"></div>
      <div class="px-12 relative z-10 mx-auto my-auto">
        <div class="uppercase text-blue-300">Answer</div>
        <div :class="[response.length < 250 && 'text-2xl', 'text-white']">
          {{ response }}
        </div>
        <div class="space-y-2 mt-5 text-2xl">
          <UiButton class="w-56 mx-auto mb-4" @click.native="answer('correct')"  color="white">
            AGREE
          </UiButton>
          <UiButton class="w-56 mx-auto" @click.native="answer('incorrect')"  color="white">
            DISAGREE
          </UiButton>
        </div>
      </div>
    </div>

    <div
      v-if="currentState === 'return'"
      class="flex absolute top-0 w-full h-full"
      style="width: 590px"
    >
      <div class="absolute bg-black w-full h-full opacity-75"></div>
      <div class="relative z-10 mx-auto my-auto">
          <video preload="auto" muted autoplay class="w-full" :src="`imgs/mp4s/${card.card.id}/${answerState}.mp4`" />
      </div>
    </div>
    
  </div>
</template>
<script>
import { mapState } from 'vuex'

export default {
  data() {
    return {
      vimeoDimensions: 590,
      mode: 'statement',
      randomQuestionId: null,
      randomSenarioId: null,
      answerType: null,
      answerState:null,
      firstLoad:true
    }
  },
  mounted(){
    // setTimeout(() => {

    //   const playPromise = this.$refs.player.play()
    //     if (playPromise !== undefined) {
    //         playPromise.then(() => {
    //         // Automatic playback started!
    //         // Show playing UI.
            
    //         console.log('its pausing')
    //         this.firstLoad = false
    //       })
    //       .catch(error => {
    //         // Auto-play was prevented
    //         // Show Play Button
    //         this.firstLoad = false
    //         this.mode = 'statement'

    //         console.log('ready to go')
    //       });
    //   }
    // }, 1);
  },
  computed: {
    response() {
      if (this.card.answerType) {
        return this.card.card.responses[this.card.randomQuestionId][
          this.card.answerType
        ][this.card.randomSenarioId].text
      }
      return null
    },
    vimeoId() {
      if (this.card.answerType) {
        return this.card.card.responses[this.card.randomQuestionId][
          this.card.answerType
        ][this.card.randomSenarioId].videoId
      }
      return null
    },
    vimeoResponseId() {
      if (this.card.answerType) {
        return this.card.card.responses[this.card.randomQuestionId][
          this.card.answerType
        ][this.card.randomSenarioId].videoId
      }
      return null
    },
    ...mapState({
      questions: (state) => state.game.questions,
      card: (state) => state.game.selectedCard,
      currentState: (state) => state.game.currentState,
      gameState: (state) => state.game.gameState,
      wager: (state) => state.game.wager,
      audioOn: (state) => state.audio.audioOn,
    }),
    questionVersion(){
      return this.card.randomSenarioId === 1 ? 'Correct Version' : 'Incorrect Version'
    }
  },
  watch: {
    mode(newMode) {
        if (newMode === 'video') {
          this.audioOn ? this.$refs.player.unmute() : this.$refs.player.mute()
          //let self = this
          // this.$refs.player.play()
          // // setTimeout(()=>{
          // //   self.$refs.player.play()
          // // }, 300)
          // // if(this.firstLoad){
            const playPromise = this.$refs.player.play()
              if (playPromise !== undefined) {
                playPromise.then(() => {
                  // Automatic playback started!
                  // Show playing UI.
                  console.log('its playing')
                })
                .catch(error => {
                  // Auto-play was prevented
                  // Show Play Button
                  console.log('failing')
                  this.$refs.player.play()
                });
            }
          // } else {
            // this.playPromise
         // }
        }
      },
    audioOn(){
      this.audioOn ? this.$refs.player.unmute() : this.$refs.player.mute()
    }
  },
  methods: {
    answer(answer) {
      const currentScore = this.$store.state.game.score

      const card = { ...this.card.card }
      let newState 
      if (answer === this.card.answerType) {
        newState = 'correct'
        this.answerState = 'correct'
        this.gameState == 'wager' ? this.$store.commit('game/setScore', (currentScore + parseInt(this.wager))) : null
        this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'correct'})
      } else {
        this.gameState == 'wager' ? this.$store.commit('game/setScore', (currentScore - parseInt(this.wager))) : this.$store.commit('game/setScore', currentScore - 25)
        newState = 'incorrect'
        this.answerState = 'incorrect'
        this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'incorrect'})
      }
      this.pushGA()
      this.$store.commit('game/setMoveCount')
      this.$store.commit('board/setBoardState', { newState })
      this.$store.commit('board/setCardState', { card, newState })
      this.$store.commit('game/setAnswerState', this.answerState)
      this.$store.commit('game/setResponseText', { newState })
      this.mode = 'return'
      this.$store.commit('game/setState', 'return')
    },
    pushGA(){
      let data ={
              event:'GameAnswer',
              category:'XsandOs Answered',
              qid:this.card.card.fullname + " | Question "+this.card.randomQuestionId +" | "+this.questionVersion,
              response:this.answerState,
              value: this.answerState === 'correct' ? 100 : 0,
            }
      dataLayer.push(data);
    }
  },
}
</script>
<style scoped>
iframe {
  width: 100% !important;
}
</style>
