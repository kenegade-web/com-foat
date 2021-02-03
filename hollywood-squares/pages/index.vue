<template>
  <div class="my-auto max-w-6xl mx-auto">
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
    <div class="flex space-x-2 justify-center">
      <UiSideBar
        v-if="
          gameState === 'board' ||
          gameState === 'question' ||
          gameState === 'computer'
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
        v-if="gameState === 'question'"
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
    }),
  },
}
</script>
