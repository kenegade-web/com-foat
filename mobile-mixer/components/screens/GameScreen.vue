<template>
  <div
  :class="{ hidden: isHidden }" class="relative flex-wrap flex h-full mx-auto w-full bg-cover px-6 lg:bg-contain bg-center bg-no-repeat lg:py-12 pb-12" >
    <div
      class="md:mt-6 w-full w-5 mt-3 text-white flex justify-evenly text-3xl"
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
    <div class="mx-auto h-full my-auto w-full">
      <UiOverlay ref="overlay" @overlayClicked="nextState"></UiOverlay>
      <div class="game-wrap" :class="{'invisible':gameHidden}">
        <div class="md:text-2xl text-1xl max-w-3xl mt-12 text-center text-black mt-4 lg:w-10/12 mx-auto h-32" >
          <div :class="{hidden: !questionActive}" class="animated fadeInDown ">{{ currentQuestion }}</div>      
        </div>
        <div class="flex justify-center w-full overflow-y-hidden h-65 pt-8 -mt-8">
          <UiCard v-for="(item, index) in answerArray" :key="index" class="card-wrap w-1/3 mx-auto relative z-20" ref="card" :renderedText="item[0]" :renderedCorrect="item[1]" @cardClicked="processClickedCard" @cardsFlipped="setCardState" ></UiCard>
        </div>
        <div class="flex absolute bottom-0 pr-4">
          <div class="w-1/3"><img class="flex pedestal w-11/12 mx-auto z-0" src="imgs/pedestal.png" alt="pedestal"/></div>
          <div class="w-1/3"><img class="flex pedestal w-11/12 mx-auto z-0" src="imgs/pedestal.png" alt="pedestal"/></div>
          <div class="w-1/3"><img class="flex pedestal w-11/12 mx-auto z-0" src="imgs/pedestal.png" alt="pedestal"/></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>

import {gsap} from "gsap";
export default {
  mounted(){
    setTimeout(()=>{
      this.setAnimations();
    }, 100)
    setTimeout(() => {
      this.cardSwitch.reverse();
      this.cardArray = this.$refs.card;
    },101);
  },
  data() {
    return {
      isHidden:true,
      gameHidden:false,
      timer: 0,
      currentQuestionNum: 0,
      currentAnswer: '',
      questions: Array,
      cardArray:[],
      isAnswered: false,
      incorrect:0,
      timeStart: '',
      t: Number,
      elapsedTime: {},
      questionTimer: '',
      questionActive: false,
      minutes: '',
      seconds: '',
      milliseconds: '',
      cardSwitch: gsap.timeline(),
      flips:0,
      clickable:false,
      isAnswered: false,
      changeQuestion:false,
      flipDelay:3000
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
      response(){
        if(this.questions[0]){
          return this.questions[this.currentQuestionNum]["response"]
        }
      },
      points(){
        return Math.round(30 - (10*this.incorrect));
      }
    },
  methods: {
    setAnimations(){
        let thisObj = this;
        this.cardSwitch = gsap.to('.card-wrap', .6, {css:{marginTop: '35%'}, stagger: .2, ease:"back.in", onComplete:function(){
            thisObj.resetCards();
        }})
    },
    ///RESET THE CARDS MAIN METHOD
    resetCards(){
      let thisObj = this;

      ///SHUFFLE THE ARRAY OF POSSIBLE ANSWERS
      this.shuffleAnswerArray();

      ///HIDE THE CORRECT/INCORRECT MARKERS WITHIN EACH THE CARD COMPONENT
      setTimeout(()=>{
        for (var i = 0; i< thisObj.cardArray.length; i++){
          thisObj.cardArray[i].isAnswered = false;
        }
        ///IF WE'RE NOT CHANGING THE QUESTION JUST FLY THE NOW RESET CARDS BACK IN AFTER A HALF SECOND
        if(!this.changeQuestion){
            this.cardSwitch.reverse();
            this.flipDelay = 3000
        }
      }, 500);
      ///AFTER 3 SECONDS FLIP THE CARDS
      setTimeout(()=>{
        this.cardArray[0].state = 'flipCards'
      }, this.flipDelay)
    },

    shuffleAnswerArray(){
      ///SHUFFLE THE ARRAY OF POSSIBLE ANSWERS
      this.$arrayShuffle.shuffle(this.answerArray)
      let thisObj = this
      setTimeout(() => {
        this.resetAnswers()
      }, 10);
    },
    ///RESET THE ANSWERS WITHIN THE CARDS
    resetAnswers(){
        for (var i = 0; i< this.$refs.card.length; i++){
          this.$refs.card[i].answerText = this.answerArray[i][0]
          this.$refs.card[i].answerCorrect = this.answerArray[i][1]
        }
    },
    setCardState(){
      this.questionActive = this.flips > 1 ? true:false
      this.clickable = !this.clickable;
    },
    processClickedCard(clickCorrect){
      if(clickCorrect){
        this.correctAnswer();
      } else {
        this.incorrectAnswer();
      }
    },
    incorrectAnswer(){
      this.incorrect = this.incorrect>2 ? this.incorrect : this.incorrect+1;
        this.$refs.overlay.response = this.response;
        setTimeout(() => {
          this.cardSwitch.play()
        }, 3000);
    },
    correctAnswer() {
      this.gameHidden = false;
      this.questionActive = false;
      // if(this.incorrect > 0){
      this.flips = 0;
      this.$refs.overlay.isHidden = false;
      // }
      this.changeQuestion = true;
      this.cardSwitch.play();
      
      //score the correct answer
      this.$parent.points += this.points
    },
    nextState(){
      if(this.currentQuestionNum >9){
        this.changeState(results);
      } else {
        this.currentQuestionNum++;
        this.changeQuestion = false;
        this.flipDelay = 15000;
        this.resetCards()
        
        this.$refs.overlay.isHidden = true;
        this.gameHidden = false;
      }
    },
    changeState(newState) {
      this.$parent.state = newState
      this.$parent.updateGame()
      this.$parent.startGame()
    },

    

    ///////////////////////////////////////////////TIMER METHODS///////////////////////////////////////
    // goTime() {
    //   this.timeStart = new Date().getTime()
    //   this.questionTimer = setInterval(this.setTimer, 1)
    // },
    // setTimer() {
    //   const u = new Date().getTime()
    //   this.t = 10000 - (u - this.timeStart) // 1:30
    //   // this.t = 9000000 - (u - this.timeStart); // ~30min testing time
    //   const milliseconds = Math.floor((this.t / 10) % 100)
    //   const seconds = Math.floor((this.t / 1000) % 60)
    //   const minutes = Math.floor((this.t / 1000 / 60) % 60)
    //   this.elapsedTime = {
    //     total: this.t,
    //     minutes,
    //     seconds,
    //     milliseconds,
    //   }

    //   if (this.t > 0 && this.questions.length >= 1) {
    //     this.updateTime()
    //   } else {
    //     console.log('time up')
    //     this.$parent.timeRemaining = this.t
    //     this.stopTimer()
    //   }
    // },
    // updateTime() {
    //   if (this.elapsedTime.minutes < 10) {
    //     this.minutes = '0' + this.elapsedTime.minutes
    //   } else {
    //     this.minutes = this.elapsedTime.minutes
    //   }
    //   if (this.elapsedTime.seconds < 10) {
    //     this.seconds = '0' + this.elapsedTime.seconds
    //   } else {
    //     this.seconds = this.elapsedTime.seconds
    //   }

    //   if (this.elapsedTime.milliseconds < 10) {
    //     this.milliseconds = '0' + this.elapsedTime.milliseconds
    //   } else {
    //     this.milliseconds = this.elapsedTime.milliseconds
    //   }
    // },
    // startTimer() {
    //   this.timerThread = setInterval(this.updateTime, 10)
    // },
    // stopTimer() {
    //   clearInterval(this.questionTimer)
    //   this.minutes = '00'
    //   this.seconds = '00'
    //   this.milliseconds = '00'
    //   this.$parent.changeState('results')
    // },
  },
}
</script>


