<template >
  <section class="h-full w-full bg-center bg-cover absolute overflow-x-hidden" style=" background-image: url('/imgs/bg.jpg');">
          <div class="pb-12 h-full flex my-auto mx-auto  bg-cover bg-bottom" style="">
            <div class="my-auto mx-10 h-screen lg:mx-auto w-11/12 max-w-6xl" style="max-height: 600px; max-width: 1200px;">
              <ScreensIntroScreen class="lg:py-20" ref="intro"></ScreensIntroScreen>
              <ScreensInstructionsScreen class="lg:py-20" ref="instructions"></ScreensInstructionsScreen>
              <ScreensGameScreen ref="game"></ScreensGameScreen> 
              <ScreensResultsScreen ref="results"></ScreensResultsScreen> 
            </div>
          </div>
          <!-- <img class="absolute top-0 z-20" style="max-width: 90px;" src="/imgs/utility/corner-cut.png"> -->
  </section>

</template>

<script>

  import {mapState} from 'vuex';
  import questions from './json/mobilemixer.json';
  import messages from './json/mobilemixer.json';
  import { TweenMax, Power4 } from "gsap";




  export default {
    name:"Main",
    asyncData ({ params }) {
      return { questions }
    },
    data: function() {
      return {
        questions: JSON,
        //messages: JSON,
        state: 'intro',
        email:'',
        initial:true,
        delayStart: false,
        numCorrect: 0,
        points: 0,
        totalPoints: 0,
        questionsAnswered:0,
        finalPoints:0,

        gaData:{
          event:'GameAnswer',
          category:'Mobile Mixer Questions Answered',
          qid:'',
          response:'',
          value:0,
        }
      }
    },
    transition: {
      enter(el, done) {
        console.log("entering NONE");
        TweenMax.from(el, 1, {
          opacity: 0,
          ease: Power4.easeOut,
          onComplete: done
        });
      },
      leave(el, done) {
        console.log("leaving NONE");
        TweenMax.to(el, .5, {
          opacity: 0,
          ease: Power4.easeOut,
          onComplete: done
        });
      }
    },
    mounted(){

        this.$refs.game.questions = this.questions.questions;
        this.$refs.game.messages = this.questions.messages;
        this.changeState('intro');
        //this.checkUser();
    },
    computed:{
        answeredAll:function(){
            if(this.questionsAnswered == 10){
                //this.changeState('timesUp');
                return true;
            }
        },
        isIE:function(){
            if(navigator.userAgent.match(/Trident.*rv\:11\./)){
                return true;
            } else {
                return false;
            }
        },
        result(){
            if(this.totalPoints>100){
              return "PERFECT";
            } else if(this.totalPoints>50){
              return "PASS";
            } else {
              return "FAIL";
            }
         },
    },
    methods:{
        pushGa(){
          if(this.state == 'game' || this.state == 'reset' ){
            //dataLayer.push(this.gaData);
          } else {
            let results ={
              event:'GameEnd',
              gameId:'GameEnd - TT200502',
              numCorrect: this.numCorrect+"/"+this.questionsAnswered,
              timeleft:'Time Left:'+this.globalTimer,
              value:this.totalPoints,
            }
            //dataLayer.push(results);
          }
        },

        changeState(state){
            //HANDLE ONE TIME SETUP AND STATE CHANGE PREP HERE
            this.state = state;
            console.log('State Change: ' + state);

            switch(this.state){
                case 'intro':

                    this.$refs.intro.bgHide = false;

                    break;

                case "instructions":
                    this.$refs.results.isHidden = true;
                    this.$refs.game.isHidden = true;
                    this.$refs.intro.isHidden = true;
                    this.$refs.instructions.isHidden = false;

                    break;

                case "game":
                    this.$refs.game.initialize();
                    this.$refs.results.isHidden = true;
                    this.$refs.intro.isHidden = true;
                    this.$refs.instructions.isHidden = true;

                    break;

                case 'results':
                    this.pushGa();
                    this.$refs.results.isHidden = false;
                    // this.$refs.reportingComponent.total.score = this.finalPoints;
                    // this.$refs.reportingComponent.total.result = this.result;
                    // this.$refs.reportingComponent.total.achievement = this.achievement;
                    // this.$refs.reportingComponent.reportFinal();

                    break;

                 case "reset":
                    //reset for repeat play
                    this.$refs.results.isHidden = true;
                    this.$refs.game.isHidden = false;
                    this.resetAll();

                    break;
              
            }
            
        },
        scoreUpdate(value){
          if(Math.round(this.totalPoints+value)<0){
            this.totalPoints = 0;
          } else {
            this.totalPoints = Math.round(this.totalPoints+value);
          }
        },
        resetAll(){
          this.points = 0;
          this.totalPoints = 0;
          this.questionsAnswered = 0;
          this.numCorrect = 0;
          this.$refs.game.questions = this.questions;

          // this.timeRemaining = 0;
          // this.finalPoints = 0;
          // this.percTimeRemain = 0;

          // this.$refs.game.isQuestion = false;
          // this.$refs.game.questions = [];
          // this.$refs.game.hasTime = true;

          // this.$refs.game.$refs.hud.currentTime = 10;

          //this.$refs.game.resetTiles();
        },

        
    }

  }
</script>