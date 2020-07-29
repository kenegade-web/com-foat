/* eslint-disable no-undef */
<template>
  <section
    class="h-full w-full bg-center bg-cover absolute overflow-x-hidden"
    style="background-color: #185ca2;"
  >
    <div
      :class="{ 'bg-blur': introBg }"
      class="absolute top-0 left-0 h-screen w-screen bg-cover bg-center transition-filter"
      style="filter: none; background-image: url('/imgs/jumble/bg.jpg');"
    ></div>
    <div class="pb-12 h-full flex my-auto mx-auto bg-cover bg-bottom" style="">
      <div
        class="my-auto mx-10 h-screen w-full lg:px-24 lg:mx-auto max-w-6xl"
        style="max-height: 600px;"
      >
        <intro-screen
          ref="introScreen"
        ></intro-screen>
        <game-screen ref="gameScreen"></game-screen>
        <results-screen ref="resultsScreen"></results-screen>
        <instructions-screen ref="instructionsScreen"></instructions-screen>
      </div>
    </div>
    <!-- <reporting
      ref="reportingComponent"
      :activityCode="activityCode"
      :currentUser="currentUser"
      :periodId="periodId"
    ></reporting> -->
    <img
      class="hidden absolute top-0 z-20"
      style="max-width: 90px;"
      src="/imgs/utility/corner-cut.png"
    />

    <img
      :class="{ 'lg:hidden hidden': !introBg }"
      class="absolute bottom-0 z-20 hidden lg:flex mb-4 xl:ml-24"
      style="max-width: 212px; pointer-events: none; left: 0em;"
      src="/imgs/jumble/minions/1.png"
    />
    <img
      :class="{ 'lg:hidden hidden': !introBg }"
      class="absolute bottom-0 z-20 hidden lg:flex mb-4 xl:mr-24"
      style="max-width: 212px; pointer-events: none; right: 0em;"
      src="/imgs/jumble/minions/2.png"
    />

    <img
      :class="{ 'lg:hidden hidden': introBg }"
      class="animated fadeInLeft absolute bottom-0 z-20 hidden xl:ml-16 lg:flex mb-4"
      style="max-width: 280px; pointer-events: none; left: 1em;"
      src="/imgs/jumble/minions/3.png"
    />
    <img
      :class="{ 'lg:hidden hidden': introBg }"
      class="animated fadeInRight absolute bottom-0 z-20 hidden xl:mr-16 lg:flex mb-4"
      style="max-width: 280px; pointer-events: none; right: 1em;"
      src="/imgs/jumble/minions/4.png"
    />
  </section>
</template>



<script>

// import { TweenMax, Power4 } from 'gsap'


// import IntroScreen from '~/components/screens/IntroScreen.vue'
// import GameScreen from '~/components/screens/GameScreen.vue'
// import ResultsScreen from '~/components/screens/ResultsScreen.vue'
// import InstructionsScreen from '~/components/screens/InstructionsScreen.vue'
// import Reporting from '~/../components/global/Reporting.vue'
// import XButton from '~/../components/games/global/XButton.vue'
//import questions from './json/questions.json'

export default {
  transition: {
    name: 'enter',
    enter(el, done) {
      console.log('enter ANIMATION')
    },
  },
  components: {
    IntroScreen,
    GameScreen,
    ResultsScreen,
    InstructionsScreen,
  },
  
  async asyncData({ $content }) {
    const questions = await $content('questions').fetch()
    return { questions }
  },
  data() {
    return {
      questions: JSON,
      points: 0,
      state: 'intro',
      timerPaused: false,
      gameActive: false,
      secondEntry: false,
      client: '',
      timeRemaining: 0,
      user: {},
      activityCode: 200501,
      periodId: 501,
      numCorrect: 0,
      totalPoints: 0,
      bonusPoints: 0,
      bonusExp: 0,
      percTimeRemain: 0,
      gaData: {
        event: 'GameAnswer',
        category: 'MJ Question Answered',
        qid: '',
        response: '',
        value: 0,
      },
    }
  },
  computed: {
    introBg() {
      if (this.state == 'intro' || this.state == 'instructions') {
        return true
      } else {
        return false
      }
    },
    result() {
      if (this.points > 40) {
        return 'PERFECT'
      } else if (this.points > 20) {
        return 'PASS'
      } else {
        return 'FAIL'
      }
    },
    secondsRemain() {
      return this.timeRemaining / 100
    },
    achievement() {
      const expSub = Math.ceil((this.points / 6000) * 150 + this.bonusExp)
      return expSub
    },
  },
  methods: {
    pushGoogle() {
      if (this.state === 'game') {
        // eslint-disable-next-line no-undef
        // dataLayer.push(this.gaData)
      } else {
        const results = {
          event: 'GameEnd',
          gameId: 'GameEnd - MJ200501',
          numCorrect: this.numCorrect,
          timeleft: 'Time Left:' + this.timeRemaining,
          value: this.points,
        }
        // eslint-disable-next-line no-undef
        // dataLayer.push(results)
      }
    },
    changeState(state) {
      // HANDLE ONE TIME SETUP AND STATE CHANGE PREP HERE
      this.state = state
      console.log('State Change: ' + state)

      this.$refs.instructionsScreen.isActive = false // hide leaderboard screen
      this.$refs.introScreen.isActive = false // show intro screen
      this.$refs.gameScreen.isActive = false // hide game screen
      this.$refs.resultsScreen.isActive = false // hide game screen

      switch (this.state) {
        case 'intro':
          this.$refs.introScreen.isActive = true // show intro screen
          break

        case 'game':
          this.$refs.gameScreen.isActive = true // show game screen
          this.$refs.gameScreen.canAnswer = true // show game screen

          this.timerPaused = false
          this.gameActive = true
          this.points = 0
          this.totalPoints = 0

          this.$refs.gameScreen.questions = Array.from(this.questions)
          this.$refs.gameScreen.$refs.answerBox.value = ''

          this.$refs.gameScreen.scramble()
          this.$refs.gameScreen.goTime()

          break

        case 'results':
          this.pushGoogle()
          if (this.timeRemaining >= 30000) {
            this.timeRemaining = 30000
          }

          this.percTimeRemain = this.timeRemaining / 30000

          this.bonusPoints = Math.round(this.percTimeRemain * 2000)
          this.bonusExp = Math.round(this.percTimeRemain * 50)

          this.totalPoints = Math.ceil(this.points + this.bonusPoints)

          console.log('bonus points: ' + this.bonusPoints)
          console.log('Times Up! Final Score: ' + this.points)

          this.$refs.resultsScreen.isActive = true // show game screen
          // this.$refs.reportingComponent.total.score = this.totalPoints
          // this.$refs.reportingComponent.total.result = this.result
          // this.$refs.reportingComponent.total.achievement = this.achievement
          // this.$refs.reportingComponent.reportFinal()

          this.$refs.gameScreen.canAnswer = false
          this.gameActive = false

          break


        case 'instructions':
          this.$refs.instructionsScreen.isActive = true // hide leaderboard screen
          break
      }
    },
  },
}
</script>
<style lang="scss" scoped>

  .bg-blur{
    /* Add the blur effect */
    filter: blur(8px) !important;
    
  }

  .transition-filter{
    -webkit-filter: blur(8px);
    -webkit-transition: .25s -webkit-filter ease-in-out;
    -moz-transition: .25s -moz-filter ease-in-out;
    -moz-transition: .25s filter ease-in-out;
    -ms-transition: .25s -ms-filter ease-in-out;
    -o-transition: .25s -o-filter ease-in-out;
    transition: .25s filter ease-in-out, .25s -webkit-filter ease-in-out;
  }

</style>
