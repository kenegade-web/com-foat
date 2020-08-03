<template>
  <div
  :class="{ hidden: isHidden }" class="relative flex-wrap flex h-full mx-auto w-full bg-cover px-6 lg:bg-contain bg-center bg-no-repeat lg:py-12 pb-12" >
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
      class="mx-auto h-full my-auto w-full"
    >
      <div class="md:text-2xl text-1xl max-w-3xl mt-12 text-center text-black mt-4 lg:w-10/12 mx-auto h-32" >
        <div :class="{hidden: !showQuestion}" class="animated fadeInDown ">{{ currentQuestion }}</div>      
      </div>
      <div class="flex justify-center w-full">
        <UiCard v-for="(item, index) in answerArray" :key="index" class="w-1/3" ref="card" :renderedText="item[0]" :renderedCorrect="item[1]" @correctAnswer="onCorrectAnswer" ></UiCard>

        <!-- <UiCard class="w-1/3" ref="card" :answerText="item[0]" :correct="item[1]"></UiCard>
        <UiCard class="w-1/3" ref="card"></UiCard>
        <UiCard class="w-1/3" ref="card"></UiCard> -->
      </div>
      <div class="flex -mt-1">
        <div class="w-1/3"><img class="flex pedestal mx-auto z-0" src="imgs/pedestal.png" alt="pedestal"/></div>
        <div class="w-1/3"><img class="flex pedestal mx-auto z-0" src="imgs/pedestal.png" alt="pedestal"/></div>
        <div class="w-1/3"><img class="flex pedestal mx-auto z-0" src="imgs/pedestal.png" alt="pedestal"/></div>
      </div>

    </div>
  </div>
</template>

<script>


export default {

  data() {
    return {
      isHidden:true,
      timer: 0,
      canAnswer: true,
      currentAnswer: '',
      isWrong: false,
      questions: Array,
      currentQuestionNum: 0,
      timeStart: '',
      t: Number,
      elapsedTime: {},
      questionTimer: '',
      minutes: '',
      seconds: '',
      milliseconds: '',
      cardsHidden: false,
    }
  },
  // watch:{
  //   cardsHidden:function(){
  //     console.log('hidden')
  //   }
  // },
  computed: {
      currentQuestion(){
        if(this.questions[0]){
          return this.questions[this.currentQuestionNum]["question"]
        }
      },
      answerArray(){
        if(this.questions[0]){
          return this.questions[this.currentQuestionNum]["options"]
        }
      },
      showQuestion(){
        return this.cardsHidden ? true : false 
      },
    },
  mounted() {
    console.log('Component mounted.')

  },
  methods: {
    shuffleAnswers(){
      this.$arrayShuffle.shuffle(this.answerArray)
      let thisObj = this
      setTimeout(() => {
        thisObj.resetAnswers()
      }, 10);
    },
    resetAnswers(){
      console.log('swapping');
        for (var i = 0; i< this.$refs.card.length; i++){
          this.$refs.card[i].answerText = this.answerArray[i][0]
          this.$refs.card[i].answerCorrect = this.answerArray[i][1]
        }
    },
    onCorrectAnswer(){
      //this.currentQuestionNum++;
    },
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
