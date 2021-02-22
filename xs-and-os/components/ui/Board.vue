<template>
<div class="relative">
   <UiCover  v-if="gameState !== 'choose' && gameState !== 'firstChoice' && gameState !== 'computer' && gameState !== 'Owinner'&& gameState !== 'Xwinner' && gameState !== 'TIEwinner' "/>
  <div class="grid grid-cols-3 gap-2" v-else>
    <div 
      class="absolute border-4 border-red-600 cover h-full z-10" 
      :class="[gameState === 'Owinner' ? 'border-gray-600':'border-blue-600']" 
      style="width:101%;height:100.4%"  
      v-if="gameState === 'Owinner'|| gameState === 'Xwinner' || gameState === 'TIEwinner'"/>
    <UiCard v-for="(card, index) in cards" :key="index" :position="index" :card="card"/>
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
      this.$store.commit('board/setCardPool')
      const cards = [...this.cards]

      for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.round(Math.random() * (i + 1))
        const temp = cards[i]
        cards[i] = cards[j]
        cards[j] = temp
      }

      // LOGIC TO SET THE CENTER SQUARE
      // const centerCardIndex = cards.findIndex((card) => card.id === 5)

      // const centerCard = cards[centerCardIndex]
      // cards[centerCardIndex] = cards[4]
      // cards[4] = centerCard

      this.$store.commit('board/setCards', cards)
    },

  },
}
</script>
