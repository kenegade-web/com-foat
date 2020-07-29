<template>
  <div
  :class="{ hidden: isHidden }" class="animated fadeInDown relative flex-wrap flex h-full mx-auto w-full bg-cover px-6 lg:bg-contain bg-center bg-no-repeat lg:py-12 pb-12" style="background-image: url(/imgs/jumble/board-bg.png);"  >
    <div
      class="lg:mt-6 w-full w-5 mt-3 text-white flex justify-evenly text-3xl"
    >
      <div
        class="text-center w-36 minion-text-yellow"
        style="min-width: 110px;"
      >
       <span class="w-10 inline-block text-center"> {{ minutes }}</span>:<span class="w-10 inline-block text-center">{{ seconds }}</span>:<span class="w-10 inline-block text-center">{{ milliseconds }}</span>
      </div>
      <div
        class="text-blue text-center w-48 lg:w-auto"
        style="min-width: 100px;"
      >
        SCORE: {{ this.$parent.points }}
      </div>
    </div>
    <div
      class="mx-auto h-full my-auto flex flex-wrap"
      style="max-height: 260px;"
    >
      <div class="md:text-2xl text-1xl max-w-3xl text-center text-white mt-4 lg:w-10/12 mx-auto" >
        {{ currentQuestion }}
      </div>

      <div class="lg:flex justify-center w-full">
        <div v-for="(item, index) in filteredList" :key="index">
          <Card :letter="item[0]" :color="item[1]"></Card>
        </div>
      </div>

    </div>
  </div>
</template>

<script>
import Card from '../ui/Card.vue'


export default {
  components: {
    Card,
  },
  data() {
    return {
      isHidden:true,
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
      questionTimer: '',
      minutes: '',
      seconds: '',
      milliseconds: '',
    }
  },
  computed: {
    
    },
  mounted() {
    console.log('Component mounted.')

  },
  methods: {
    resetCards(){},
    goTime() {
      this.timeStart = new Date().getTime()
      this.questionTimer = setInterval(this.setTimer, 1)
    },
    setTimer() {
      const u = new Date().getTime()
      this.t = 10000 - (u - this.timeStart) // 1:30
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
        console.log('time up')
        this.$parent.timeRemaining = this.t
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
    startTimer() {
      this.timerThread = setInterval(this.updateTime, 10)
    },
    stopTimer() {
      clearInterval(this.questionTimer)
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

    checkAnswer() {
      if (
        this.$refs.answerBox.value.toUpperCase() == this.currentAnswer ||
        this.mobileAnswer == this.currentAnswer
      ) {
        console.log('Correct')

          //this.$parent.gaData.response = this.$refs.answerBox.value.toUpperCase()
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
        
        this.$parent.gaData.response = this.$refs.answerBox.value.toUpperCase()
        this.isWrong = true
        console.log('Wrong')
        setTimeout(() => {
          this.isWrong = false
        }, 500)
        // Reporting value for GA
        this.$parent.gaData.value = 0
      }

      // Reporting response for GA
      // Reporting Qid for GA
      //this.$parent.pushGoogle()

      this.resetCards()
    },
    scramble() {
      // find random word in array
      const newQuestion = this.questions[
        Math.floor(Math.random() * this.questions.length)
      ]
      // set the selected question copy
      this.currentQuestion = newQuestion.question

      
      this.currentAnswer = newQuestion.answer.toUpperCase()
      // set the selected question copy
      this.$parent.gaData.qid = newQuestion.qid
      this.resetCards()
    }
  },
}
</script>
