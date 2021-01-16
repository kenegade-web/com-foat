<template>
  <div class="grid grid-cols-3 gap-2 max-w-lg">
    <div
      v-for="(card, index) in cards"
      :key="index"
      class="bg-red-500 my-auto mx-auto w-36 lg:w-40"
    >
      <img class="w-full" :src="`imgs/avatars/${index + 1}.jpg`" />
    </div>
  </div>
</template>
<script>
import { mapState } from 'vuex'

export default {
  computed: {
    ...mapState({
      cards: (state) => state.board.cards,
    }),
  },
}
</script>
