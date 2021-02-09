<template>
<div class="relative">
   <UiCover  v-if="gameState !== 'choose' && gameState !== 'computer' "/>
  <div class="grid grid-cols-3 gap-2" v-else>
    <UiCard v-for="(card, index) in cards" :key="index" :card="card" />
  </div>
</div>
</template>
<script>
import { mapState } from 'vuex'

export default {
  computed: {
    ...mapState({
      cards: (state) => state.board.cards,
      bonusCards: (state) => state.board.bonusCards,
      gameState: (state) => state.game.gameState,
    }),
  },
  mounted() {
    const possibleQuestions = []
    for (let i = 0; i < this.cards.length; i++) {
      possibleQuestions.push(Object.keys(this.cards[i].responses))
    }   
  },
  methods: {
    shuffleCards() {
      const cards = [...this.cards]

      for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.round(Math.random() * (i + 1))
        const temp = cards[i]
        cards[i] = cards[j]
        cards[j] = temp
      }

      const centerCardIndex = cards.findIndex((card) => card.id === 5)

      const centerCard = cards[centerCardIndex]
      cards[centerCardIndex] = cards[4]
      cards[4] = centerCard

      this.$store.commit('board/setCards', cards)
    },

  },
}
</script>
