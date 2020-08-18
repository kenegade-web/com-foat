<template>
  <div
    :class="{ hidden: !isActive }"
    class="bg-black bg-opacity-75 animated fadeIn relative flex-wrap flex h-full mx-auto w-full bg-cover px-6 lg:bg-contain bg-center bg-no-repeat py-12"
  >
    <div class="mx-auto relative mt-6 rounded-lg lg:px-5 lg:py-1">
      <img
        class="mx-auto lg:mt-5 w-3/4 lg:w-11/12"
        style="max-width: 900px;"
        src="imgs/jumble/titles/times-up.png"
      />
    </div>

    <div
      v-if="this.$parent.points >= 3000"
      class="px-20 lg:text-2xl text-1xl max-w-3xl w-full text-center text-white mt-4 lg:w-10/12 mx-auto"
    >
      But you did it! You solved
      <span class="font-bold">{{ this.$parent.points / 300 }}</span> puzzles,
      earning you that sweet, sweet 300 Miles. Of course, you could always go
      faster. Want to give it another try?
    </div>

    <div
      v-else
      class="px-20 lg:text-2xl text-1xl max-w-3xl w-full text-center text-white mt-4 lg:w-10/12 mx-auto"
    >
      Pretty good! You solved
      <span class="font-bold">{{ this.$parent.points / 300 }}</span> out of the
      10 puzzles you need to earn all 300 Miles. That means you only earned
      {{ this.$parent.achievement }}
      Miles. But I bet you've got another try in you. Why not give it another
      shot? Play again to win the race and earn your 300 Miles!
    </div>

    <div
      :class="{ hidden: this.$parent.points >= 6000 }"
      class="w-full mt-6 flex justify-center"
    >
      <button
        class="pill-button minion-bg-blue mb-3"
        @click="changeState('game')"
      >
        TRY AGAIN
      </button>
    </div>
    <div
      :class="{ hidden: this.$parent.points < 6000 }"
      class="w-full mt-6 flex justify-center"
    >
      <button
        class="pill-button minion-bg-blue mb-3"
        @click="changeState('game')"
      >
        PLAY AGAIN
      </button>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isActive: false,
    }
  },
  computed: {
    activeScreen() {
      if (this.$parent.points >= 50 && !this.$parent.secondEntry) {
        return 'accomplished'
      } else if (this.$parent.points >= 50 && this.$parent.secondEntry) {
        return 'complete'
      } else {
        return 'failed'
      }
    },
  },
  mounted() {
    console.log('Component mounted.')
  },
  methods: {
    changeState(newState) {
      this.$parent.changeState(newState)
    },
    updateEntryScore() {
      const userEmail = this.$parent.user.empEmail
      const thisObj = this
      const url = '/form-update'
      axios
        .post(url, {
          email: userEmail,
          score: this.$parent.points,
          time: this.$parent.timeRemaining,
        })
        .then(function (response) {
          console.log(response.data)
          thisObj.changeState('confirmation')
        })
    },
  },
}
</script>
