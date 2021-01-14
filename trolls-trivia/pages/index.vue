<template >
  <section class="h-full w-full bg-center bg-cover absolute overflow-x-hidden" style=" background-image: url('imgs/bg.jpg');">
          <div class="pb-12 h-full flex my-auto mx-auto  bg-cover bg-bottom" style="">
            <div class="my-auto mx-10 h-screen lg:mx-auto w-11/12 max-w-6xl" style="max-height: 600px; max-width: 1000px;">
              <ScreensIntroScreen class="lg:py-20" ref="intro"></ScreensIntroScreen>
              <ScreensBoardScreen ref="board"></ScreensBoardScreen> 
              <ScreensResultsScreen ref="results"></ScreensResultsScreen> 
            </div>
          </div>
            <UiAudioModule ref="audio" :audioTracks="this.audioTracks.audioTracks"/>
          <!-- <img class="absolute top-0 z-20" style="max-width: 90px;" src="/imgs/utility/corner-cut.png"> -->
  </section>

</template>

<script>

  import {mapState} from 'vuex';
  // import questions from './json/questions.json';
  import { TweenMax, Power4 } from "gsap";

  // import IntroScreen from '~/components/screens/IntroScreen.vue';
  // import ResultsScreen from '~/components/screens/ResultsScreen.vue';
  // import BoardScreen from '~/components/screens/BoardScreen.vue';


  export default {

    async asyncData({ $content }) {
      try {
        const questions = await $content('questions').only(['questions','bonus']).fetch()
        const audioTracks = await $content('audio').only(['audioTracks']).fetch()
        return { questions, audioTracks }
        } catch (err) {
         alert(err) // TypeError: failed to fetch
      }
    },
    data: function() {
      return {
         audioTracks:JSON,
        questions: JSON,
        state: 'intro',
        email:'',
        globalTimer: 91,
        timerPaused: true,
        delayStart: false,
        isStreaking:false,
        isTesting:false,
        activityCode:200502,
        periodId: 501,
        numCorrect: 0,
        points: 0,
        totalPoints: 0,
        streakCount:0,
        questionsAnswered:0,
        timeRemaining:0,
        finalPoints:0,
        bonusPoints:0,
        bonusExp:0,
        percTimeRemain:0,
        achievement:0,
        factor:0,
        catchup:0,
        anchor:0,
        gaData:{
          event:'GameAnswer',
          category:'TT Questions Answered',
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
        this.$refs.board.questions = this.questions.questions;
        this.$refs.board.bonusQuestions = this.questions.bonus;
        this.$refs.board.generate();

        //this.checkUser();
    },
    computed:{
        answeredAll:function(){
            if(this.questionsAnswered == 20){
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
          if(this.state == 'board' || this.state == 'reset' ){
            dataLayer.push(this.gaData);
          } else {
            let results ={
              event:'GameEnd',
              gameId:'GameEnd - TT200502',
              numCorrect: this.numCorrect+"/"+this.questionsAnswered,
              timeleft:'Time Left:'+this.globalTimer,
              value:this.totalPoints,
            }
            dataLayer.push(results);
          }
        },
        startGame(){
            xurealEX.gameEventStart();
            this.gameTimer = setInterval(this.updateGame, 1000);
        },
        updateGame(){
            //HANDLE LOOPING AND CONSTANT GAME ACTIVITY HERE
            switch(this.state){
                
                case 'board':
                case 'reset':
                    if(!this.timerPaused && this.globalTimer > 0 && this.questionsAnswered < 20){
                        this.globalTimer--; 
                        this.$refs.board.$refs.hud.currentTime = this.globalTimer;                        
                        console.log('Current Time: ' + this.globalTimer);
                    } else if(this.globalTimer<1 ) {
                        this.changeState('timesUp');
                        this.$refs.audio.playAudio('end-fanfare')
                    }else if(this.questionsAnswered == 20){
                        this.changeState('timesUp');
                        this.$refs.audio.playAudio('end_game')
                    }
                    break;
            }

        },
        changeState(state){

            //HANDLE ONE TIME SETUP AND STATE CHANGE PREP HERE
            this.state = state;
            console.log('State Change: ' + state);

            switch(this.state){
                case "board":
                     this.$refs.audio.playAudio('music')
                    this.$refs.results.isHidden = true;
                    this.timerPaused = false;
                    this.$refs.board.isHidden = false;
                    this.$refs.intro.bgHide = true;

                    if(!this.delayStart){
                        this.$refs.audio.playAudio('shuffle')
                        this.startGame();
                    } else {
                        setTimeout(this.startGame(), 2000);
                    }

                    break;

                case 'timesUp':
                    this.$refs.audio.killAudio('music')
                    this.$refs.board.hasTime = false;
                    this.$refs.board.isModal = true;
                    this.$refs.board.isQuestion = true;

                    break;

                case 'results':
                    this.$refs.audio.playAudio('end_success');
                    this.calculateResults();
                    this.pushGa();
                    this.$refs.results.isHidden = false;
                    xurealEX.gameEventOver(this.achievement, this.numCorrect, 21);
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
                    this.$refs.board.isHidden = true;
                    this.$refs.intro.bgHide = false;

                    break;

                 case "reset":
                    //reset for repeat play
                    this.$refs.intro.bgHide = true;
                    this.$refs.results.isHidden = true;
                    this.$refs.board.isHidden = false;
                    clearInterval(this.gameTimer);
                    this.resetAll();
                    // if(!this.delayStart){
                        //this.startGame();
                    // } else {
                    setTimeout(this.startGame(), 2000);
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
          this.globalTimer = 91;
          this.points = 0;
          this.totalPoints = 0;
          this.streakCount = 0;
          this.questionsAnswered = 0;
          this.numCorrect = 0;
          this.timeRemaining = 0;
          this.finalPoints = 0;
          this.bonusPoints = 0;
          this.bonusExp = 0;
          this.percTimeRemain = 0;
          this.achievement = 0;
          this.factor = 0;
          this.catchup = 0;
          this.anchor = 0;
          this.$refs.board.isQuestion = false;
          this.$refs.board.isModal = false;
          this.$refs.board.questions = [];
          this.$refs.board.bonusQuestions = [];
          this.$refs.board.hasTime = true;

          this.$refs.board.$refs.hud.currentTime = 90;
          this.$refs.board.questions = this.questions.questions;
          this.$refs.board.bonusQuestions = this.questions.bonus;
          this.$refs.board.generate();

          this.$refs.board.resetTiles();
           this.$refs.audio.playAudio('music')
        },
        calculateResults(){
              //Time Bonus Calcs
              if(this.globalTimer >= 70){
                this.globalTimer = 70;
                this.percTimeRemain = 1;
              } else {

                this.percTimeRemain = (this.globalTimer/70);
              }
              this.bonusPoints = Math.round(this.percTimeRemain *148.2352941);
              this.bonusExp = this.percTimeRemain * 30;
              //Time Bonus Calcs
              this.finalPoints = Math.round(this.totalPoints + this.bonusPoints);
              this.calculateAchievement(this.totalPoints);
        },
        calculateAchievement(y){
        
          let x = parseInt(y);
          console.log("X:"+x);

          if(x<=84){
              this.factor = 0.584415584

          } else if(x<=168){
              this.factor =0.525974026
              this.catchup = 49.09090909
              this.anchor=84;
          }
          else if(x<=252){
              this.factor = 0.467532468
              this.catchup = 93.27272727
              this.anchor=168;
          }

          else if(x<=336){
              this.factor = 0.409090909
              this.catchup = 132.5454545
              this.anchor=252;
          }
            else if(x<=420){
              this.factor =0.350649351
              this.catchup = 166.9090909
              this.anchor=336;
          }
           else if(x<=504){
              
              this.factor =0.292207792
              this.catchup = 196.3636364
              this.anchor=420;
          }
           else if(x<=588){
              
              this.factor =0.233766234
              this.catchup = 220.9090909
              this.anchor=504;
          }           
          else if(x<=672){
              
              this.factor =0.175324675
              this.catchup = 240.5454545
              this.anchor=588;
          }
          else if(x<= 756){
             
              this.factor =0.116883117
              this.catchup = 255.2727273
              this.anchor=672;
          }          
          else if(x<= 840){
             
              this.factor =0.058441558
              this.catchup = 265.0909091
              this.anchor=756;
          }  else{
             
              this.factor =0.025441558
              this.catchup = 280.0909091
              this.anchor=841;
          }

          console.log('anchor:'+this.anchor +" factor: "+this.factor + " catchup:" + this.catchup + " points"+x)
            var expSub = Math.round(((this.totalPoints-this.anchor) * this.factor) + this.catchup + this.bonusExp);
            console.log(expSub);
            if(expSub>=300){
              this.achievement = 300
            } else{
              this.achievement = expSub;
            }
         }
    }

  }
</script>