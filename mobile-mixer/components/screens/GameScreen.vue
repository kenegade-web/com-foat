<template>
  <div
  :class="{ hidden: isHidden }" class="animated fadeIn relative flex-wrap flex h-full mx-auto w-full lg:pt-12 pb-12" >
    <div
      class="md:mt-6 w-full w-5 h-8 lg:h-auto mt-3 text-white flex justify-evenly text-2xl lg:text-3xl" :class="{ hidden: gameHidden }"
    >
      <div
        class="text-center w-36 bg-black rounded-full lg:pt-1"
        style="min-width: 250px;"
      >
        {{ this.$parent.points }} Miles
      </div>
      <div
        class="bg-black text-center w-48 lg:w-auto rounded-full h-8 lg:h-auto"
        style="min-width: 250px;"
      >
       <div class="battery-wrap flex h-full overflow-hidden">
         <img class="animated zoomInLeft mx-auto my-auto w-12 lg:w-20" v-if="this.battery == 3" src="imgs/battery-full.png" alt="">
          <img class="animated fadeIn mx-auto my-auto w-12 lg:w-20" v-else-if="this.battery == 2" src="imgs/battery-med.png" alt="">
         <img class="animate-ping fadeIn mx-auto my-auto w-12 lg:w-20" v-else-if="this.battery == 1" src="imgs/battery-low.png" alt="">
         <img class="animated zoomInDown mx-auto my-auto w-12 lg:w-20" v-else src="imgs/battery-empty.png" alt=""> 
       </div>
      </div>
    </div>
    <div class="mx-auto h-full my-auto w-full">
      <UiOverlay ref="overlay" @overlay-clicked="nextState"></UiOverlay>
      <div class="game-wrap" :class="{'invisible':gameHidden}">
        <div class="lg:text-2xl text-1xl max-w-3xl lg:mt-12 text-center text-black mt-4 lg:w-10/12 mx-auto h-24 lg:h-32" >
          <div :class="{hidden: !questionActive || isAnswered }" class="animated fadeInDown ">{{ currentQuestion }}</div>      
        </div>
        <div class="relative flex justify-center w-full overflow-y-hidden h-52 lg:h-65 pt-8 -mt-8">
          <!-- This div covers up the questions so they are not clickable while the answers are showing -->
          <div v-if="!this.clickable" class="absolute opacity-0 cover h-full w-full z-30"></div>
          <!-- //This div covers up the questions so they are not clickable while the answers are showing -->
          <UiCard v-for="(item, index) in answerArray" :key="index" :class="{'margintop': initial}" class="card-wrap w-1/3 mx-auto relative z-20 mt-0" ref="card" :renderedText="item[0]" :renderedCorrect="item[1]" @cardClicked="processClickedCard" @cardsFlipped="setCardState" @changeFace="changeCardFace" ></UiCard>
        </div>
        <div class="flex absolute bottom-0">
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

    setTimeout(() => {
      this.cardArray = this.$refs.card;
    }, 100);
  },
  data() {
    return {
      isHidden:true,
      gameHidden:false,
      round:0,
      currentQuestionNum: 0,
      currentAnswer: '',
      questions: Array,
      messages: Array,
      cardArray:[],
      cardShowTiming:2000,
      isAnswered: false,
      incorrect:0,
      questionActive: false,
      cardSwitch: gsap.timeline(),
      battery:3,
      clickable:false,
      isAnswered: false,
      changeQuestion:false,
      forward:true,
      initial:true,
      newRound:false
    }
  },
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
      answerResponse(){
        if(this.questions[0]){
          return this.questions[this.currentQuestionNum]["response"]
        }
      },
      transitionMessage(){
        if(this.messages[0]){
          return this.messages[this.round]["transition"]
        }
      },
      transitionHeader(){
        if(this.messages[0]){
          return this.messages[this.round]["intro"]
        }
      },
      roundButton(){
        if(this.messages[0]){
          return this.messages[this.round]["button"]
        }
      },
      points(){
        switch(this.round){
          case 0:
              if(this.incorrect == 0){
                return 10;
              } else if( this.incorrect == 1) {
                return 5;
              } else if(this.incorrect == 2){
                return 2.5;
              } 
              return 0;
            break;
          case 1:
              if(this.incorrect == 0){
                return 20;
              } else if( this.incorrect == 1) {
                return 10;
              } else if(this.incorrect == 2){
                return 5;
              } 
              return 0;
            break;
          case 2:
              if(this.incorrect == 0){
                return 30;
              } else if( this.incorrect == 1) {
                return 15;
              } else if(this.incorrect == 2){
                return 7.5;
              } 
              return 0;
            break;
        } 
      }
    },
  methods: {
    initialize(){
        let thisObj = this;
        setTimeout(() => {
          gsap.set('.card-back', {css:{rotationY:-180}});
          gsap.set('.card-front', {css:{rotationY:0}});
          this.isHidden = false;
        }, 800);
        if(this.$parent.initial){
          this.cardSwitch = gsap.to('.card-wrap', { css:{marginTop: '35%'}, stagger: .2, ease:"back.in", onComplete:function(){
              thisObj.initial = false;
              thisObj.resetCards();
          }})
          this.$parent.initial = false;
        } else {
          ///WHEN WE ARE RESETTING THE GAME DO THIS...
          this.$refs.overlay.isHidden = true;
          this.$refs.overlay.entering = false;
          this.newRound = false;
          this.changeQuestion = false;
          this.battery = 3;
          this.resetCards();
        }
    },
    ///RESET THE CARDS MAIN METHOD
    resetCards(){
      let thisObj = this;

      ///SHUFFLE THE ARRAY OF POSSIBLE ANSWERS
      this.shuffleAnswerArray();

      ///HIDE THE CORRECT/INCORRECT MARKERS WITHIN EACH THE CARD COMPONENT
        if(!this.changeQuestion){
          ///RESET THE ANSWER POSITIONS AFTER A HALF SECOND
          for (var i = 0; i< thisObj.cardArray.length; i++){
            thisObj.cardArray[i].isAnswered = false;
            thisObj.cardArray[i].textHidden = false;
          }
          setTimeout(()=>{
            ///IF WE'RE NOT CHANGING THE QUESTION JUST FLY THE NOW RESET CARDS BACK IN AFTER A HALF SECOND
            this.cardSwitch.reverse();

             ///THEN AFTER 5 SECONDS FLIP THE CARDS TO HIDE THE ANSWERS
            setTimeout(()=>{
                this.cardArray[0].flipCard();
            }, this.cardShowTiming)
          } , 500);
        } 
    },

    shuffleAnswerArray(){
      ///SHUFFLE THE ARRAY OF POSSIBLE ANSWERS
      this.$arrayShuffle.shuffle(this.answerArray);
      let thisObj = this;
      setTimeout(() => {
        this.resetAnswers()
      }, 10);
    },
    ///RESET THE ANSWERS WITHIN THE CARDS
    resetAnswers(){
        for (var i = 0; i< this.cardArray.length; i++){
          this.cardArray[i].answerText = this.answerArray[i][0]
          this.cardArray[i].answerCorrect = this.answerArray[i][1]
        }
    },
    changeCardFace(){
       this.forward = !this.forward
       for (var i = 0; i< this.cardArray.length; i++){
          this.cardArray[i].forward = this.forward
        }
    },
    setCardState(){
      ///SHOW THE QUESTION AFTER THE CARDS FLIP FOR THE FIRST TIME
      this.questionActive = true;
      // this.clickable = !this.clickable;
    },
    processClickedCard(clickCorrect){
      this.clickable = false;
      this.$refs.overlay.response = this.answerResponse;
      if(clickCorrect){
        this.correctAnswer();
      } else {
        this.incorrectAnswer();
      }
    },
    incorrectAnswer(){
      this.incorrect = this.incorrect>2 ? 3 : this.incorrect+1;
      this.battery--;
      setTimeout(() => {
        this.cardSwitch.play()
      }, 1500);
    },
    correctAnswer() {
      setTimeout(() => {
        this.questionActive = false;
        this.gameHidden = true;
        this.$refs.overlay.exiting = false;
        this.$refs.overlay.entering = false;
        this.$refs.overlay.enteringResponse = true;
        this.$refs.overlay.isHidden = false;
        this.cardSwitch.play();
      }, 2000);

      this.changeQuestion = true;
      //score the correct answer
      this.$parent.points += this.points
    },
    nextState(){
      if(this.currentQuestionNum == 2 && this.round == 2){
        this.$refs.overlay.exiting = true;
        setTimeout(() => {
          this.changeState('results');
        }, 1000);
      } else if (this.currentQuestionNum == 2)
      {
        this.$refs.overlay.exiting = true;
        setTimeout(() => {
          this.nextRound()
          this.$refs.overlay.exiting = false;
          this.$refs.overlay.entering = true;
        }, 800);
      } else {
        //MAKE SURE YOU RESET THE STATE TO JUST THE GENERIC "GAME" STATE AFTER EACH ROUND CHANGE
        this.$parent.state = "game";
        if(!this.newRound){
          this.currentQuestionNum++;
        } else {
          this.newRound = false
          this.$refs.overlay.header= "WAY TO GO!";  
        }
        this.battery = 3;
        this.incorrect = 0;
        this.changeQuestion = false;
        this.resetCards();
        
        this.$refs.overlay.entering = true;
        this.$refs.overlay.enteringResponse = false;
        this.$refs.overlay.isHidden = true;
        this.gameHidden = false;
      }
    },
    nextRound(){
      this.round++;
      this.newRound = true;
      this.currentQuestionNum = 0;
      let roundString = 'round'+Math.floor(this.round+1);
      this.questions = this.$arrayShuffle.shuffle(this.$parent.questions.questions[roundString]);
      this.$parent.state = 'round'+Math.floor(this.round+1);
      this.$refs.overlay.response = this.transitionMessage;
      this.$refs.overlay.header= this.transitionHeader;  
    },
    changeState(newState) {
      this.$parent.changeState(newState);
    },
  }
}
</script>
<style scoped>
  /* .margintop{
    margin-top:250px;
  } */
</style>

