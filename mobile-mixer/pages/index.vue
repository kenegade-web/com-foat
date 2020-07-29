<template >
  <section class="h-full w-full bg-center bg-cover absolute overflow-x-hidden" style=" background-image: url('/imgs/bg.jpg');">
          <div class="pb-12 h-full flex my-auto mx-auto  bg-cover bg-bottom" style="">
            <div class="my-auto mx-10 h-screen lg:mx-auto w-11/12 max-w-6xl" style="max-height: 600px; max-width: 1000px;">
              <intro-screen class="lg:py-20" ref="intro"></intro-screen>
              <instructions-screen class="lg:py-20" ref="instructions"></instructions-screen>
              <game-screen ref="game"></game-screen> 
              <results-screen ref="results"></results-screen> 
            </div>
          </div>
          <!-- <img class="absolute top-0 z-20" style="max-width: 90px;" src="/imgs/utility/corner-cut.png"> -->
  </section>

</template>

<script>

  import {mapState} from 'vuex';
  import questions from './json/questions.json';
  import { TweenMax, Power4 } from "gsap";

  import IntroScreen from '~/components/screens/IntroScreen.vue';
  import InstructionsScreen from '~/components/screens/InstructionsScreen.vue';
  import ResultsScreen from '~/components/screens/ResultsScreen.vue';
  import GameScreen from '~/components/screens/GameScreen.vue';


  export default {
    components: {
      IntroScreen,
      InstructionsScreen,
      ResultsScreen,
      GameScreen
    },
    asyncData ({ params }) {
      return { questions }
    },
    data: function() {
      return {
        questions: JSON,
        state: 'intro',
        email:'',
        timerPaused: true,
        questionTimer: 10,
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

        this.$refs.game.questions = this.questions;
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
        startGame(){
            this.questionimer = setInterval(this.updateGame, 1000);
        },
        updateGame(){
            //HANDLE LOOPING AND CONSTANT GAME ACTIVITY HERE
            switch(this.state){
                
                case 'game':
                case 'reset':
                   
                    if(!this.timerPaused && this.questionsAnswered < 10){
                        this.questionTimer--; 
                        this.$refs.game.$refs.hud.currentTime = this.questionTimer;                        
                        console.log('Current Time: ' + this.questionTimer);
                    } else if(this.questionTimer<1 ) {
                        this.changeState('cardTransition');
                    }else if(this.questionsAnswered == 10){
                        this.changeState('end');
                    }
                    break;
            }

        },
        changeState(state){

            //HANDLE ONE TIME SETUP AND STATE CHANGE PREP HERE
            this.state = state;
            console.log('State Change: ' + state);

            switch(this.state){
                case "instructions":

                    this.$refs.results.isHidden = true;
                    this.timerPaused = true;
                    this.$refs.game.isHidden = true;
                    this.$refs.intro.isHidden = true;
                    this.$refs.instructions.isHidden = false;

                    // if(!this.delayStart){
                    //     this.startGame();
                    // } else {
                    //     setTimeout(this.startGame(), 2000);
                    // }

                    break;
                case "game":

                    this.$refs.results.isHidden = true;
                    this.timerPaused = false;
                    this.$refs.game.isHidden = false;
                    this.$refs.intro.bgHide = true;

                    if(!this.delayStart){
                        this.startGame();
                    } else {
                        setTimeout(this.startGame(), 2000);
                    }

                    break;

                case 'timesUp':

                    this.$refs.game.hasTime = false;
                    this.$refs.game.isModal = true;
                    this.$refs.game.isQuestion = true;

                    break;

                case 'results':
                    this.pushGa();
                    this.$refs.results.isHidden = false;
                    // this.$refs.reportingComponent.total.score = this.finalPoints;
                    // this.$refs.reportingComponent.total.result = this.result;
                    // this.$refs.reportingComponent.total.achievement = this.achievement;
                    // this.$refs.reportingComponent.reportFinal();

                    break;

                case 'intro':

                    this.$refs.intro.bgHide = false;

                    break;

                case 'home':
                    this.resetAll();
                    this.$refs.game.isHidden = true;
                    this.$refs.intro.bgHide = false;

                    break;

                 case "reset":
                    //reset for repeat play
                    this.$refs.intro.bgHide = true;
                    this.$refs.results.isHidden = true;
                    this.$refs.game.isHidden = false;
                    clearInterval(this.questionTimer);
                    this.resetAll();
                    // if(!this.delayStart){
                        //this.startGame();
                    // } else {
                    //setTimeout(this.startGame(), 2000);
                    //}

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
          this.timeRemaining = 0;
          this.finalPoints = 0;
          this.percTimeRemain = 0;

          this.$refs.game.isQuestion = false;
          this.$refs.game.questions = [];
          this.$refs.game.hasTime = true;

          this.$refs.game.$refs.hud.currentTime = 10;
          this.$refs.game.questions = this.questions;

          //this.$refs.game.resetTiles();
        },

        
    }

  }
</script>