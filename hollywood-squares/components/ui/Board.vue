<template>
  <div class="grid grid-cols-3 gap-2 max-w-lg">
    <UiCard v-for="(card, index) in cards" :key="index" :card="card" />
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
