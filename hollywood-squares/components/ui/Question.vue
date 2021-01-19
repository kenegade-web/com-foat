<template>
  <div v-if="card" class="relative">
    <div class="w-full relative h-76 mt-16">
      <client-only>
        <vimeo-player
          ref="player"
          :player-width="630"
          class="absolute left-0 top-0"
          controls="false"
          :video-id="501936651"
        />
      </client-only>
      <div class="absolute bottom-0 flex w-full -mb-16 ml-16">
        <div
          class="title flex relative mx-auto bg-white border-4 border-black leading-none py-2 px-10 text-center"
        >
          <div class="my-auto">
            <div class="text-4xl font-bold">{{ card.name }}</div>
            <div class="text-2xl italic text-sm">{{ card.title }}</div>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="showOverlay"
      class="flex absolute top-0 w-full h-full ml-4"
      style="width: 600px"
    >
      <div class="absolute bg-black w-full h-full opacity-75"></div>
      <div class="relative z-10 w-2/3 mx-auto my-auto">
        <div class="uppercase text-blue-300">Answer</div>
        <div class="text-white text-2xl">
          <!-- {{ card.question }} -->
        </div>
        <div class="space-y-2 mt-5 text-2xl">
          <UiButton class="w-56 mx-auto" @click.native="answer('agree')">
            AGREE
          </UiButton>
          <UiButton class="w-56 mx-auto" @click.native="answer('disagree')">
            DISAGREE
          </UiButton>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { mapState } from 'vuex'

export default {
  data() {
    return {
      showOverlay: false,
    }
  },
  computed: {
    ...mapState({
      card: (state) => state.game.selectedCard,
    }),
  },
  mounted() {
    console.log('mounted')
  },
  methods: {
    answer(answer) {
      this.$store.commit('game/setState', 'board')
    },
  },
}
</script>
<style scoped>
iframe {
  width: 100% !important;
}
</style>
