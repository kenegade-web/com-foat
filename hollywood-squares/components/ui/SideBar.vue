<template>
  <div
    class="animate__animated animate__fadeIn relative border-4 border-blue-500 max-w-sm"
    style="min-height: 500px"
  >
    <!-- eslint-disable-next-line prettier/prettier -->
    <div 
      class="absolute h-24 left-0 top-0 w-full" 
      style="background: linear-gradient(180deg, rgb(251 251 251) 0%, rgb(255 255 255) 50%);">
    </div>
    <div class="border-4 border-black w-full h-full p-4 z-10 relative">
      <img class="mt-2 mx-auto w-3/5" src="imgs/XandOs.svg" alt="" />
      <div class="text-sm mt-3 mb-1 text-blue font-bold" v-html="eyebrowText"></div>
      <div class="text-base font-light">
        <div  v-if="currentState === 'board'  && gameState !== 'choose' && gameState !== 'Xwinner' && gameState !== 'Owinner'"> <!--- Introduction -->
          <span v-html="sideBarBodyText"></span>
           <UiButton
            class="w-56 mx-auto mt-16"
            @click.native="$store.commit('game/setGameState','choose')" v-if="gameState == 'instructions'"
          >
            LET'S PLAY
          </UiButton>
          <UiButton
            class="w-56 mx-auto mt-8"
            @click.native="$store.commit('game/setGameState','instructions')" v-else
          >
            NEXT
          </UiButton>
        </div>  <!--- ///Introduction -->
        <h1 
          class="border-4 font-bold leading-none mb-4 mt-20 pb-2 pt-3 px-12 rounded-full text-4xl text-center text-white" 
          :class="[gameState === 'Owinner' ? 'bg-gray-600':'bg-blue-600']" 
          v-if="currentState ==='board' && (gameState === 'Xwinner' || gameState === 'Owinner')"
          v-html="sideBarBodyText">
        </h1> 
        <div class="text-2xl  mt-16" v-if="currentState === 'question' && gameState !== 'wager'" v-html="statement"></div> <!--- Question Span -->
        <!--- BONUS Span -->
        <h1 class="font-bold mb-4 mt-16 text-2xl text-blue-600 text-center" v-if="showBonusPrep">Preparing Bonus Question</h1> 
        <div class="mx-auto flex" v-if="showBonusPrep">
          <svg
            class="mx-auto animate-spin h-12 w-12 text-blue-700"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            ></circle>
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        </div>
        <div class="text-2xl mt-16 animate__animated animate__fadeIn text-center" v-if="currentState === 'question' && gameState == 'wager'" v-html="bonusQuestion"/> <!--- Question Span -->
        <div  v-if="currentState === 'board' && gameState == 'choose'"> <!--- Selection Span -->
          <span class="block text-center text-3xl  font-bold mt-24" v-html="sideBarBodyText"></span>
        </div>
        <div v-if="currentState === 'return'">
          <div class="mt-16 text-3xl text-center text-blue-600 font-bold">
            {{ responseText }}
          </div>
          <h1 class="mb-16 text-2xl text-center" v-html="resultHeader"/> 
           <UiButton v-if="gameState !== 'wager'"
            class="w-56 mx-auto"
            @click.native="$store.commit('game/setState', 'computer'), $store.commit('game/setGameState', 'computer')"
          >
            NEXT
          </UiButton>
          <UiButton v-else
            class="w-56 mx-auto"
            @click.native="$store.commit('game/setState', 'gameover')"
          >
            NEXT
          </UiButton>

        </div>
        <div v-if="currentState === 'computer' && winner !== 'O' && winner !=='X'" class="text-center">
          <span class="block text-center text-3xl font-bold mt-24" v-html="sideBarBodyText"></span>
          <div class="mx-auto flex">
            <svg
              class="mx-auto animate-spin h-12 w-12 text-blue-700"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              ></circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          </div>
        </div>
        <div v-if="currentState === 'bonus'">
          <div v-html="sideBarBodyText"/>
          <UiWager v-if="gameState === 'wager'"/>
        </div>
      </div>
    </div>
    <div
      class="flex border-t-4 bg-blue-800 border-blue-500 w-full absolute bottom-0 p-1 z-20"
    >
      <div
        class="bg-white flex text-lg font-bold uppercase mx-auto my-auto w-48 px-4 pt-2 pb-1 text-center"
      >
        <div class="mx-auto flex space-x-2 text-2xl">
          <div class="text-blue-500 ">{{ score }}</div>
          <div>Miles</div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { mapState } from 'vuex'

export default {
  computed: {
    ...mapState({
      card: (state) => state.game.selectedCard,
      currentState: (state) => state.game.currentState,
      eyebrow: (state) => state.game.eyebrowText,
      gameText: (state) => state.game.gameText,
      gameState: (state) => state.game.gameState,
      questions: (state) => state.game.questions,
      bonusQuestion: (state) => state.board.selectedBonusQuestion.statement,
      responseText: (state) => state.game.responseText,
      resultHeader: (state) => state.game.resultHeader,
      showBonusPrep: (state) => state.game.showBonusPrep,
      score: (state) => state.game.score,
      winner: (state) => state.game.winner,
    }),
    statement() {
      return this.questions.find(
        (question) => question.id === this.card.randomQuestionId
      ).statement
    },
    eyebrowText(){
      return this.eyebrow[this.gameState]
    },
    sideBarBodyText(){
      return this.gameText[this.gameState]
    }
  },
  watch: {
    winner(newState) {
      let self = this
      self.$store.commit('game/setState', 'board')
      if (newState === 'X') {
        console.log('winner '+newState)
        setTimeout(function () {
          self.$store.commit('game/setState', 'bonus')
          self.$store.commit('game/setGameState', 'wager')
        }, 4000)
      }
      if(newState === 'O'){
        setTimeout(function () {
          self.$store.commit('game/setState', 'gameover')
        }, 4000)
      }
    }
}
}
</script>
