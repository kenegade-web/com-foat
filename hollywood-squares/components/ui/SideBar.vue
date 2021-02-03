<template>
  <div
    class="animate__animated animate__fadeIn relative border-4 border-blue-500"
    style="min-height: 500px"
  >
    <!-- eslint-disable-next-line prettier/prettier -->
    <div class="absolute top-0 left-0 h-16 w-full" style="background: linear-gradient(180deg, rgba(255, 255, 255, 0) -189.74%, #FFFFFF 70.51%), #000000;"></div>
    <div class="border-4 border-black w-full h-full p-4 z-10 relative">
      <img class="w-8/12 mx-auto" src="/imgs/logo.png" alt="" />
      <div class="mt-6 text-1xl">
        <span v-if="currentState === 'question'">
          {{ statement }}
        </span>
        <span v-if="currentState === 'board'">
          It's your turn! Click on a square to answer!
        </span>
        <span v-if="currentState === 'computer'">
          The computer is answering...
        </span>
      </div>
    </div>
    <div
      class="flex border-t-4 bg-blue-800 border-blue-500 w-full absolute bottom-0 p-1 z-20"
    >
      <div
        class="bg-white flex text-lg font-bold uppercase mx-auto my-auto w-48 px-4 py-2 text-center"
      >
        <div class="mx-auto flex space-x-2">
          <div>Points</div>
          <div class="text-blue-500">{{ score }}</div>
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
      score: (state) => state.game.score,
      questions: (state) => state.game.questions,
      card: (state) => state.game.selectedCard,
      currentState: (state) => state.game.currentState,
    }),
    statement() {
      return this.questions.find(
        (question) => question.id === this.card.randomQuestionId
      ).statement
    },
  },
}
</script>
