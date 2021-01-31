<template>
  <div v-if="card" class="relative flex">
    <div style="height: 500px; width: 500px">
      <client-only>
        <vimeo-player
          v-if="vimeoId"
          ref="player"
          :player-width="500"
          :player-height="500"
          controls="false"
          :video-id="vimeoId"
          @ended="mode = 'answer'"
        />
      </client-only>
      <div class="absolute bottom-0 flex w-full">
        <div
          class="title flex relative mx-auto bg-white border-4 border-black leading-none py-2 px-10 text-center"
        >
          <div class="my-auto">
            <div class="text-4xl font-bold">{{ card.card.name }}</div>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="mode === 'statement'"
      class="flex absolute top-0 w-full h-full"
      style="width: 500px"
    >
      <div class="absolute bg-black w-full h-full opacity-75"></div>
      <div class="px-12 relative z-10 mx-auto my-auto">
        <div class="space-y-2 mt-5 text-2xl">
          <UiButton class="w-56 mx-auto" @click.native="mode = 'video'">
            PLAY
          </UiButton>
        </div>
      </div>
    </div>

    <div
      v-if="mode === 'answer'"
      class="flex absolute top-0 w-full h-full"
      style="width: 500px"
    >
      <div class="absolute bg-black w-full h-full opacity-75"></div>
      <div class="px-12 relative z-10 mx-auto my-auto">
        <div class="uppercase text-blue-300">Answer</div>
        <div class="text-white text-2xl">
          {{ response }}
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
      mode: 'statement',
      randomQuestionId: null,
      randomSenarioId: null,
      answerType: null,
    }
  },
  computed: {
    response() {
      if (this.card.answerType) {
        return this.card.card.responses[this.card.randomQuestionId][
          this.card.answerType
        ][this.card.randomSenarioId].text
      }
      return null
    },
    vimeoId() {
      if (this.card.answerType) {
        return this.card.card.responses[this.card.randomQuestionId][
          this.card.answerType
        ][this.card.randomSenarioId].videoId
      }
      return null
    },
    ...mapState({
      questions: (state) => state.game.questions,
      card: (state) => state.game.selectedCard,
    }),
  },
  watch: {
    mode(newMode) {
      if (newMode === 'video') {
        this.$refs.player.mute()
        this.$refs.player.play()
      }
    },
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
