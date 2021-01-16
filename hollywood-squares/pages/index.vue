<template>
  <div class="my-auto">
    <div :class="[gameState !== 'loading' && 'hidden']" class="h-76 flex">
      <div class="my-auto mx-auto">
        <UiButton @click.native="$store.commit('game/setState', 'board')">
          Play Button
        </UiButton>
      </div>
    </div>
    <div
      :class="[
        gameState !== 'board' && 'hidden',
        'flex space-x-2 lg:space-x-12 justify-center',
      ]"
    >
      <UiSideBar class="w-1/3" />
      <UiBoard />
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
