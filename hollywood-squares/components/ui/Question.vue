<template>
  <div v-if="card" class="relative">
    <div class="w-full relative h-76 ">
      <client-only>
        <vimeo-player
          v-if="vimeoId"
          ref="player"
          :player-width="500"
          :player-height="500"
          class="absolute left-0 top-0"
          controls="false"
          :video-id="vimeoId"
          @ended="mode = 'answer'"
        />
      </client-only>
      <!-- <div class="absolute bottom-0 flex w-full ml-16">
        <div
          class="title flex relative mx-auto bg-white border-4 border-black leading-none py-2 px-10 text-center"
        >
          <div class="my-auto">
            <div class="text-4xl font-bold">{{ card.name }}</div>
            <div class="text-2xl italic text-sm">{{ card.title }}</div>
          </div>
        </div>
      </div> -->
    </div>

    <div
      v-if="mode === 'statement'"
      class="flex absolute top-0 w-full h-full ml-4"
      style="width: 600px"
    >
      <div class="absolute bg-black w-full h-full opacity-75"></div>
      <div class="px-12 relative z-10 mx-auto my-auto">
        <div class="uppercase text-blue-300">Answer</div>
        <div class="text-white text-2xl">
          {{ statement }}
        </div>
        <div class="space-y-2 mt-5 text-2xl">
          <UiButton class="w-56 mx-auto" @click.native="mode = 'video'">
            CONTINUE
          </UiButton>
        </div>
      </div>
    </div>

    <div
      v-if="mode === 'answer'"
      class="flex absolute top-0 w-full h-full ml-4"
      style="width: 600px"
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
    statement() {
      if (this.answerType) {
        return this.questions.find(
          (question) => question.id === this.randomQuestionId
        ).statement
      }
      return null
    },
    response() {
      if (this.answerType) {
        return this.card.responses[this.randomQuestionId][this.answerType][
          this.randomSenarioId
        ].text
      }
      return null
    },
    vimeoId() {
      if (this.answerType) {
        return this.card.responses[this.randomQuestionId][this.answerType][
          this.randomSenarioId
        ].videoId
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
  mounted() {
    const possibleQuestions = Object.keys(this.card.responses)
    this.randomQuestionId =
      possibleQuestions[Math.floor(Math.random() * possibleQuestions.length)]

    this.randomSenarioId = Math.floor(Math.random() * 2) + 1

    const answerArray = ['correct', 'incorrect']
    this.answerType =
      answerArray[Math.floor(Math.random() * answerArray.length)]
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
