<template>
  <div
    :class="[
      !isAnswered && 'hover:border-blue-500 cursor-pointer',
      'relative animate__animated animate__flipInY my-auto mx-auto w-36 lg:w-48 border-4  border-black bg-black',
    ]"
    @click="answerCard"
  >
    <img
      :class="[isAnswered && 'opacity-25', 'w-full']"
      :src="`imgs/avatars/${card.id}.jpg`"
    />
    <div class="absolute bottom-0 flex w-full">
      <div
        :class="[
          isAnswered && 'opacity-25',
          'title flex relative mx-auto bg-white border-2 border-black leading-none py-1 px-3 text-center',
        ]"
      >
        <div class="my-auto">
          <div>{{ card.name }}</div>
          <div class="italic text-sm">{{ card.title }}</div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    card: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      isAnswered: false,
    }
  },
  methods: {
    answerCard() {
      if (!this.isAnswered) {
        this.isAnswered = true
        this.$store.commit('game/setSelectedCard', { ...this.card })
        this.$store.commit('game/setState', 'question')
      }
    },
  },
}
</script>
