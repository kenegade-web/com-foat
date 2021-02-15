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
        <SidebarIntro  v-if="currentState === 'board' && gameState !== 'choose' && gameState !== 'Xwinner' && gameState !== 'Owinner'" :sideBarBodyText="sideBarBodyText"/>
        <SidebarWinner v-if="currentState ==='board' && (gameState === 'Xwinner' || gameState === 'Owinner')" :sideBarBodyText="sideBarBodyText"/>
        <SidebarQuestion v-if="currentState === 'question' && gameState !== 'wager'" :statement = "statement"/>
        <!--- BONUS Span -->
       
        <SidebarBonus v-if="currentState === 'bonus' || currentState == 'bonusQuestion'" :sideBarBodyText="sideBarBodyText"/>
        <div class="text-2xl mt-16 animate__animated animate__fadeIn text-center" v-if="currentState === 'question' && gameState === 'wager'" v-html="bonusQuestion"/> 
        <SidebarChoose v-if="currentState === 'board' && gameState == 'choose'"  :sideBarBodyText="sideBarBodyText" />
        <SidebarReturn v-if="currentState === 'return'"/>
        <SidebarComputer v-if="currentState === 'computer' && winner !== 'O' && winner !=='X'" :sideBarBodyText="sideBarBodyText"/>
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
