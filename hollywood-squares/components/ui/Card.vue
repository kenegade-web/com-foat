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
        class="title flex relative mx-auto bg-white border-2 border-black leading-none py-1 px-3 text-center"
      >
        <div v-if="!card.state" class="text-center w-32">
          <div>{{ card.name }}</div>
          <div class="italic text-sm">{{ card.title }}</div>
        </div>
        <div v-else-if="card.state === 'correct'" class="w-32">
          <img class="w-8 mx-auto" src="imgs/x.png" />
        </div>
        <div v-else-if="card.state === 'incorrect'" class="w-32">
          <img class="w-8 mx-auto" src="imgs/o.png" />
        </div>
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
