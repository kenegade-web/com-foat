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
          {{ sidebarText }}
        </span>
        <div v-if="currentState === 'return'">
          <div>Correct Answer:</div>
          <div class="mb-3">
            {{
              card.card.responses[card.randomQuestionId]['correct'][
                card.randomSenarioId
              ].text
            }}
          </div>
          <UiButton
            class="w-56 mx-auto"
            @click.native="$store.commit('game/setState', 'computer')"
          >
            NEXT
          </UiButton>
        </div>
        <div v-if="currentState === 'computer'" class="text-center">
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
          <div class="mt-5">The computer is answering...</div>
        </div>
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
      sidebarText: (state) => state.game.sidebarText,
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
