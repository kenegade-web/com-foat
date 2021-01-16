<template>
  <div
    class="relative animate__animated animate__flipInY bg-red-500 my-auto mx-auto w-36 lg:w-40 border-4 hover:border-blue-500 cursor-pointer border-black"
    @click="answerCard"
  >
    <img class="w-full" :src="`imgs/avatars/${card.id}.jpg`" />
    <div class="absolute bottom-0 flex w-full">
      <div
        class="title flex relative mx-auto bg-white border-2 border-black leading-none py-1 px-3 text-center"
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
  methods: {
    answerCard() {
      this.$store.commit('game/setSelectedCard', { ...this.card })
      this.$store.commit('game/setState', 'question')
    },
  },
}
</script>
