<template>
  <div
    :class="[
      card.state == null &&
        currentState !== 'incorrect' &&
        'hover:border-blue-500 cursor-pointer',
      'relative animate__animated animate__flipInY my-auto mx-auto w-36 lg:w-48 border-4  border-black bg-black',
    ]"
    @click="answerCard"
  >
    <img class="w-full" :src="`imgs/avatars/${card.id}.jpg`" :class="[card.state !== null && 'p-3', card.state == 'correct' ? 'bg-blue-600' : 'bg-gray-600']" />
    <div class="absolute bottom-0 flex w-full">
      <div
        class="title flex relative mx-auto leading-none pb-1 px-4 text-center"
      >
        <div v-if="!card.state" class="text-center w-32 z-10">
          <div class="text-1xl">{{ card.name }}</div>
          <div class="italic text-sm">{{ card.region }}</div>
        </div>
        <div v-else-if="card.state === 'correct'" class="w-32 z-10">
           <h1 class="font-bold text-5xl text-blue" 
          style="margin-bottom: -10px;"
          >X</h1>
        </div>
        <div v-else-if="card.state === 'incorrect'" class="w-32 z-10">
          <h1 class="font-bold text-5xl text-gray-700" 
          style="margin-bottom: -10px;"
          >O</h1>
        </div>
        <svg class="absolute bottom-0 left-0 w-full z-0" viewBox="0 0 229 66" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.5644 64L2.4294 2H226.613L215.581 64H14.5644Z" fill="#FFF" stroke="#220652" stroke-width="4"/>
        </svg>
      </div>
    </div>
  </div>
</template>
<script>
import { mapState } from 'vuex'

export default {
  props: {
    card: {
      type: Object,
      required: true,
    },
    position:Number
  },
  computed: {
    ...mapState({
      currentState: (state) => state.game.currentState,
    })
  },
  methods: {
    answerCard() {
      if (!this.card.state && this.currentState !== 'computer') {
        this.$store.commit('board/setSelectedCardPosition', this.position)
        const card = { ...this.card }
        const newState = 'selected'
        this.$store.commit('board/setCardState', { card, newState })

        this.$store.commit('game/setSelectedCard', { ...this.card })
        this.$store.commit('game/setState', 'question'),
        this.$store.commit('game/setGameState', 'question')
      }
    },
  },
}
</script>
