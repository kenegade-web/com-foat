<template>
  <div class="my-auto mx-auto">
    <div :class="[gameState !== 'loading' && 'hidden']" class="h-76 flex">
      <div class="my-auto mx-auto">
        <UiButton
          @click.native="
            $store.commit('game/setState', 'board'), $refs.board.shuffleCards()
          "
        >
          Play Button
        </UiButton>
      </div>
    </div>
    <div
      :class="[
        gameState === 'loading' && 'hidden',
        'flex space-x-2 justify-center',
      ]"
      style="height: 590px"
    >
      <UiSideBar
        v-if="
          gameState === 'board' ||
          gameState === 'question' ||
          gameState === 'computer' ||
          gameState === 'return'
        "
        class="w-1/3"
      />
      <UiBoard
        ref="board"
        :class="[
          gameState !== 'board' && gameState !== 'computer' && 'hidden',
          'w-2/3 max-w-xl',
        ]"
      />
      <UiQuestion
        v-if="gameState === 'question' || gameState === 'return'"
        ref="question"
        :class="'w-2/3 max-w-lg'"
      />
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  computed: {
    ...mapState({
      gameState: (state) => state.game.currentState,
      cards: (state) => state.board.cards,
    }),
  },
  watch: {
    gameState(newState) {
      if (newState === 'computer') {
        const self = this
        setTimeout(function () {
          const availableCards = self.cards.filter((card) => card.state == null)
          const randomCard = {
            ...availableCards[
              Math.floor(Math.random() * availableCards.length)
            ],
          }

          self.$store.dispatch('board/selectRandomCard', randomCard)
          self.$store.commit('game/setState', 'board')
          self.$store.commit('game/setGameState', 'choose')
        }, 5000)
      }
    },
  },
}
</script>
