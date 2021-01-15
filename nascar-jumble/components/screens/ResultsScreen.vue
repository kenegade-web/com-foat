<template>
  <div
    :class="{ hidden: !isActive }"
    class=" animated fadeIn relative flex-wrap flex h-full mx-auto w-full bg-cover px-6 lg:bg-contain bg-center bg-no-repeat py-12"
  >
    <div class="mx-auto relative lg:mt-6 rounded-lg lg:px-5 lg:py-1">
      <img
        class="mx-auto lg:mt-5 w-1/2 lg:w-11/12"
        style="max-width: 900px;"
        src="imgs/jumble/titles/times-up.png" v-if="this.$parent.numCorrect < 16"
      />   
      <img
        class="mx-auto lg:mt-5 w-1/2 lg:w-11/12"
        style="max-width: 900px;"
        src="imgs/jumble/titles/great-job.png" v-else
      />
    </div>

    <div
      v-if="this.$parent.points <= 1500"
      class="px-20 lg:text-2xl text-1xl max-w-3xl w-full text-center text-white mt-4 lg:w-10/12 mx-auto"
    >
      You got off to a slow start there, solving
      <span class="font-bold" v-if=" this.$parent.points > 300 ">{{ this.$parent.points / 300 }} puzzles</span>
       <span class="font-bold" v-else>{{ this.$parent.points / 300 }} puzzle</span> and
      scoring {{ $numberFormat.commatize(this.$parent.points) }} points. That
      puts you at {{ this.$parent.achievement }} out of 300 possible Miles.
      <br /><br />
      Why don't you give it another shot? You can earn up to 300 Miles with this
      game!
    </div>
       <div
      v-else-if="this.$parent.points == 5100 && this.timeElapsed < 30"
      class="px-20 lg:text-2xl text-1xl max-w-3xl w-full text-center text-white mt-4 lg:w-10/12 mx-auto"
    >
      Amazing job! You solved <span v-if="this.$parent.numCorrect > 15">all </span>
      <span class="font-bold">{{ this.$parent.points / 300 }}</span> puzzles in under 30 seconds and
      scored {{ $numberFormat.commatize(this.$parent.points) }} points, which
      equals {{ this.$parent.achievement }} out of 300 possible Miles.
      <br /><br />
      You're so close to earning the total amount of Miles for this game. You
      have to try again!
    </div>

    <div
      v-else
      class="px-20 lg:text-2xl text-1xl max-w-3xl w-full text-center text-white mt-4 lg:w-10/12 mx-auto"
    >
      You solved <span v-if="this.$parent.numCorrect > 15">all </span>
      <span class="font-bold">{{ this.$parent.points / 300 }}</span> puzzles <span v-if="this.timeElapsed > 0">in {{this.timeElapsed}} seconds </span>and
      scored {{ $numberFormat.commatize(this.$parent.points) }} points. That gets you {{ this.$parent.achievement }} out of 300 possible Miles. Cross the finish line in under 30 seconds and all 300 miles are yours.
      <br /><br />
      You're so close to earning the total amount of Miles for this game. You
      have to try again!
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
    timeElapsed(){
      return Math.floor(60 - this.$parent.secondsRemain)
    }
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
