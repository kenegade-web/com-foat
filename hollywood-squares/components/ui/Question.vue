<template>
  <div v-if="card" class="relative flex">
    <div style="height: 500px; width: 500px">
      <client-only>
        <vimeo-player
          v-if="vimeoId"
          ref="player"
          :player-width="vimeoDimensions"
          :player-height="vimeoDimensions"
          controls="false"
          :video-id="vimeoId"
          @ended="mode = 'answer'"
        />
      </client-only>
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
        <div :class="[response.length < 250 && 'text-2xl', 'text-white']">
          {{ response }}
        </div>
        <div class="space-y-2 mt-5 text-2xl">
          <UiButton class="w-56 mx-auto" @click.native="answer('correct')">
            AGREE
          </UiButton>
          <UiButton class="w-56 mx-auto" @click.native="answer('incorrect')">
            DISAGREE
          </UiButton>
        </div>
      </div>
    </div>

    <div
      v-if="mode === 'return'"
      class="flex absolute top-0 w-full h-full"
      style="width: 500px"
    >
      <div class="absolute bg-black w-full h-full opacity-75"></div>
      <div class="px-12 relative z-10 mx-auto my-auto">
        <div class="space-y-2 mt-5 text-2xl">
          <UiButton
            class="w-56 mx-auto"
            @click.native="$store.commit('game/setState', 'computer')"
          >
            NEXT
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
      vimeoDimensions: 500,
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
        this.$refs.player.unmute()
        this.$refs.player.play()
      }
    },
  },
  methods: {
    answer(answer) {
      const currentScore = this.$store.state.game.score

      const card = { ...this.card.card }
      let newState

      if (answer === this.card.answerType) {
        console.log('you guessed correctly')
        this.$store.commit('game/setScore', currentScore + 10)
        newState = 'correct'
      } else {
        console.log('you guessed wrong')
        newState = null
      }

      this.$store.commit('board/setCardState', { card, newState })
      this.$store.commit('game/setSidebarText', { newState })
      this.mode = 'return'
    },
  },
}
</script>
<style scoped>
iframe {
  width: 100% !important;
}
</style>
