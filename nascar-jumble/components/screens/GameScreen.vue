<template>
  <div
    :class="{ hidden: !isActive }"
    class=" animated fadeInDown relative flex-wrap flex h-full mx-auto w-full bg-cover px-6 lg:bg-contain bg-center bg-no-repeat lg:py-12 pb-12"
  >
    <div
      class="flex justify-evenly lg:mt-6 lg:text-3xl mt-4 text-2xl text-white w-5 w-full"
    >
      <div
        class="border-2 border-yellow-600 h-10 lg:h-12 lg:w-auto p-1 rounded-full text-center text-black w-48 w-56"
        style="min-width: 230px; background: linear-gradient(143deg, #f7dd61 0%, #ffd713 100%);"
      >
        <span class="w-10 inline-block text-center"> {{ minutes }}</span
        >:<span class="w-10 inline-block text-center">{{ seconds }}</span
        >:<span class="w-10 inline-block text-center">{{ milliseconds }}</span>
      </div>
      <div
        class="border-2 border-green-700 h-10 lg:h-12 lg:w-auto p-1 rounded-full text-center text-white w-48 w-56"
        style="min-width: 230px; background: linear-gradient(53deg, #1d9a2e 0%, rgb(21 107 32) 100%)"
      >
        SCORE: {{ this.$parent.points }}
      </div>
    </div>

    <div
      class="mx-auto h-full my-auto flex flex-wrap"
      style="max-height: 260px;"
    >
      <div
        class="lg:text-2xl text-1xl max-w-3xl text-center text-white mt-8 lg:w-10/12 mx-auto px-12 lg:mb-6"
      >
        {{ currentQuestion }}
      </div>
      <div class="flex lg:hidden justify-center w-full">
        <div v-for="(item, index) in mobileAnswerFilter" :key="index">
          <Tile :letter="item[0]" :color="item[1]"></Tile>
        </div>
        <img
          :class="{ hidden: mobileAnswer.length <= 0 }"
          class="ml-4"
          src="imgs/jumble/tire.png"
          style="width: 25px; height: 39px;"
          @click="resetTiles"
        />
      </div>

      <div class="hidden lg:flex justify-center w-full lg:mb-6">
        <div v-for="(item, index) in filteredList" :key="index">
          <Tile :letter="item[0]" :color="item[1]"></Tile>
        </div>
      </div>

      <div class="lg:hidden flex justify-center w-full">
        <div v-for="(item, index) in filteredList" :key="index">
          <TileButton
            ref="tileButtons"
            :letter="item[0]"
            :color="item[1]"
          ></TileButton>
        </div>
      </div>

      <input
        id="answerBox"
        ref="answerBox"
        :disabled="!canAnswer"
        autocomplete="off"
        class="font-bold h-12 hidden lg:block mt-auto mx-auto pt-1 px-3 text-3xl text-center uppercase text-blue-800"
        style="
          border-radius: 3px;
          border: 2px solid rgb(236, 201, 75);
          letter-spacing: 8px;
        "
        type="text"
        name="answer"
        @change="updateTiles()"
        @keyup="checkEnterKey"
      />
    </div>

    <div class="w-full mt-auto flex justify-center">
      <button
        :disabled="!canAnswer"
        class="pill-button mr-2 bg-gray-600"
        @click="scramble"
      >
        SKIP
      </button>
      <button
        :disabled="!canAnswer"
        class="pill-button bg-blue"
        @click="checkAnswer"
      >
        SUBMIT
      </button>
    </div>
  </div>
</template>

<script>
import Tile from '../ui/Tile.vue'
import TileButton from '../ui/TileButton.vue'

export default {
  components: {
    Tile,
    TileButton,
  },
  data() {
    return {
      isActive: false,
      timer: 0,
      canAnswer: true,
      currentQuestion: 'Null',
      currentWord: 'TEST',
      currentAnswer: '',
      mobileAnswer: '',
      isWrong: false,
      questions: Array,
      timeStart: '',
      t: Number,
      elapsedTime: {},
      quizTimer: '',
      minutes: '',
      seconds: '',
      milliseconds: '',
    }
  },
  computed: {
    filteredList() {
      const output = this.currentWord.split('')

      const result = []
      for (let i = 0; i < output.length; i++) {
        const tileColors = ['white', 'red', 'blue']

        const randomColor =
          tileColors[Math.floor(Math.random() * tileColors.length)]

        result[i] = []
        result[i][0] = output[i]
        result[i][1] = randomColor
      }

      return result
    },
    mobileAnswerFilter() {
      const output = this.mobileAnswer.split('')
      // var output = this.$refs.answerBox.value.split('');

      const result = []
      for (let i = 0; i < output.length; i++) {
        const tileColors = ['white', 'red', 'blue']

        const randomColor =
          tileColors[Math.floor(Math.random() * tileColors.length)]

        result[i] = []
        result[i][0] = output[i]
        result[i][1] = randomColor
      }

      return result
    },
  },
  mounted() {
    console.log('Component mounted.')
    // set the board randomly when this is mounted
    this.$refs.answerBox.focus()
    // this.scramble();

    this.$refs.answerBox.value = ''
  },
  methods: {
    resetTiles() {
      this.$refs.answerBox.value = ''
      this.mobileAnswer = ''

      for (let i = 0; i < this.$refs.tileButtons.length; i++) {
        this.$refs.tileButtons[i].usedTile = false
      }
    },
    updateTiles(letter) {
      // this.$refs.answerBox.value += letter;
      this.mobileAnswer += letter
    },
    goTime() {
      this.timeStart = new Date().getTime()
      this.quizTimer = setInterval(this.setTimer, 1)
      this.focusInput()
    },
    setTimer() {
      const u = new Date().getTime()
      this.t = 60000 - (u - this.timeStart) // 1:30
      // this.t = 9000000 - (u - this.timeStart); // ~30min testing time
      const milliseconds = Math.floor((this.t / 10) % 100)
      const seconds = Math.floor((this.t / 1000) % 60)
      const minutes = Math.floor((this.t / 1000 / 60) % 60)
      this.elapsedTime = {
        total: this.t,
        minutes,
        seconds,
        milliseconds,
      }

      if (this.t > 0 && this.questions.length >= 1) {
        this.updateTime()
      } else {
        this.$parent.timeRemaining = this.t
        console.log('time up')
        this.stopTimer()
      }
    },
    updateTime() {
      if (this.elapsedTime.minutes < 10) {
        this.minutes = '0' + this.elapsedTime.minutes
      } else {
        this.minutes = this.elapsedTime.minutes
      }
      if (this.elapsedTime.seconds < 10) {
        this.seconds = '0' + this.elapsedTime.seconds
      } else {
        this.seconds = this.elapsedTime.seconds
      }

      if (this.elapsedTime.milliseconds < 10) {
        this.milliseconds = '0' + this.elapsedTime.milliseconds
      } else {
        this.milliseconds = this.elapsedTime.milliseconds
      }
    },
    // startTimer() {
    //   this.timerThread = setInterval(this.updateTime, 10)
    // },
    stopTimer() {
      clearInterval(this.quizTimer)
      this.minutes = '00'
      this.seconds = '00'
      this.milliseconds = '00'
      this.$parent.changeState('results')
    },
    changeState(newState) {
      this.$parent.state = newState
      this.$parent.updateGame()
      this.$parent.startGame()
    },
    checkEnterKey(e) {
      if (e.keyCode === 13) {
        this.checkAnswer()
      }
    },
    checkAnswer() {
      if (
        this.$refs.answerBox.value.toUpperCase() == this.currentAnswer ||
        this.mobileAnswer == this.currentAnswer
      ) {
        console.log('Correct')
        if (this.$refs.answerBox.value == '') {
          this.$parent.gaData.response = this.mobileAnswer
        } else {
          this.$parent.gaData.response = this.$refs.answerBox.value.toUpperCase()
        }
        this.$parent.points += 300
        for (let i = 0; i < this.questions.length; i++) {
          if (
            this.questions[i].answer.toUpperCase() ==
            this.currentAnswer.toUpperCase()
          ) {
            this.questions.splice(i, 1)
            console.log('removed element at index of: ' + i)
            console.log(this.questions.length)
          }
        }
        this.isWrong = false
        if (this.questions.length > 0) {
          this.scramble()
        }
        // Reporting value for GA
        this.$parent.numCorrect++
        this.$parent.gaData.value = 1
      } else {
        if (this.$refs.answerBox.value == '') {
          this.$parent.gaData.response = this.mobileAnswer
        } else {
          this.$parent.gaData.response = this.$refs.answerBox.value.toUpperCase()
        }
        this.isWrong = true
        this.timeStart -= 5000
        console.log('Wrong')
        setTimeout(() => {
          this.isWrong = false
        }, 500)
        // Reporting value for GA
        this.$parent.gaData.value = 0
      }

      // Reporting response for GA
      // Reporting Qid for GA
      this.$parent.pushGoogle()

      this.$refs.answerBox.focus()
      this.resetTiles()
    },
    scramble() {
      // find random word in array
      const newQuestion = this.questions[
        Math.floor(Math.random() * this.questions.length)
      ]
      // set the selected question copy
      this.currentQuestion = newQuestion.question

      this.currentWord = newQuestion.answer
        .split('')
        .sort(function () {
          return 0.5 - Math.random()
        })
        .join('')
        .toUpperCase()
      while (this.currentWord == newQuestion.answer) {
        this.currentWord = newQuestion.answer
          .split('')
          .sort(function () {
            return 0.5 - Math.random()
          })
          .join('')
          .toUpperCase()
      }
      this.currentAnswer = newQuestion.answer.toUpperCase()
      // set the selected question copy
      this.$parent.gaData.qid = newQuestion.qid
      this.resetTiles()
    },
    focusInput() {
      setTimeout(() => {
        this.$refs.answerBox.focus()
      }, 1)

      console.log('focused?')
    },
  },
}
</script>
