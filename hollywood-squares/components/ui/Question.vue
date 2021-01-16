<template>
  <div v-if="card" class="">
    <img class="w-full" :src="`/imgs/avatars/${card.id}.jpg`" />
  </div>
</template>
<script>
import { mapState } from 'vuex'

export default {
  computed: {
    ...mapState({
      card: (state) => state.game.selectedCard,
    }),
  },
}
</script>
