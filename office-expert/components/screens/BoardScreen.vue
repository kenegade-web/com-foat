<template>

     <div v-bind:class="{ hidden: isHidden }" class="flex-wrap flex h-full mx-auto w-full relative" style=" min-height: 375px;">
 
        <img class="absolute top-0 lg:hidden z-20" style="max-width: 140px; pointer-events:none;  left: -7.5%; top: 70%; transform: translateY(-50%);" src="imgs/trolls/1.png" />
        <img class="absolute top-0 lg:hidden z-20" style="max-width: 132px; pointer-events:none;  right: -8.5%; top: 70%; transform: translateY(-50%);" src="imgs/trolls/2.png" />


        
        <UiHUD v-bind:class="{ invisible: isQuestion }" ref="hud" :isStreaking="isStreaking"/>
        <ScreensTimesUpScreen v-bind:class="{ hidden: hasTime }" ref="timesUpScreen" @trailerClick="onTrailerClick"></ScreensTimesUpScreen>


        <div v-bind:class="{ invisible: isQuestion }" style="min-width: 550px;" class="justify-around flex flex-wrap lg:text-2xl text-1xl text-center w-10/12 lg:w-5/6 mx-auto px-8 lg:px-0">

            <UiTile class="animated flip" ref="tile" v-for="i in questions"  :key="questions[i]"  :renderedCategory="i.category"  :renderedQuestion="i.question" :renderedOptions="i.options" :renderedPoints="i.points" :renderedQid="i.qid" :renderedCorrect="i.answer" @clicked="onTileClick" />

        </div>
        
        <div class="w-full mt-auto flex justify-center">
                <img class="absolute top-0 lg:flex z-20 hidden" style="max-width: 300px; pointer-events:none; left: -16%; top: 70%; transform: translateY(-50%);" src="imgs/trolls/1.png" />
                <img class="absolute top-0 lg:flex z-20 hidden" style="max-width: 300px; pointer-events:none; right: -19%; top: 68%; transform: translateY(-50%);" src="imgs/trolls/2.png" />
                <ScreensQuestionScreen v-bind:class="{ hidden: !isQuestion }" ref="questionScreen" @answerClick="onAnswerClick"></ScreensQuestionScreen>
        </div>
    </div> 
</template>

<script>
import {mapState} from 'vuex'
    export default {
        name:'BoardScreen',
        data(){
            return{
                isModal: false,
                isQuestion: false,
                hasTime: true,
                hideStreak: false,
                isHidden: true,
                bonusQuestions: JSON,
                bonusQuestion: JSON,
                board: [],
                tiles:[]
            }
        },
        methods:{
            shuffle(sourceArray){
                for (var i = 0; i < sourceArray.length - 1; i++) {
                    var j = i + Math.floor(Math.random() * (sourceArray.length - i));
                    var temp = sourceArray[j];
                    sourceArray[j] = sourceArray[i];
                    sourceArray[i] = temp;
                }
                return sourceArray;
            },
            generate(){
                this.shuffle(this.questions);
            },
            onTileClick(qData, qType){
                
                this.isQuestion = true;
                this.isModal = true;
                this.$refs.questionScreen.changeState(qType);
                this.$refs.questionScreen.setQuestion(qData);
                //this.$parent.$refs.audio.playAudio('ting');
                //this.$parent.$refs.audio.muteAudio('music');

                // $('.flip').removeClass('flip');
            },
            onAnswerClick(response, points){
                this.$parent.questionsAnswered++;
                this.$parent.scoreUpdate(points);
                this.$parent.timerPaused = false;
                if(!this.$refs.questionScreen.isBonus){
                    this.isModal = false;
                    if(response == 'correct'){
                        this.$parent.streakCount++;
                        this.$el.getElementsByClassName('tilePlaying')[0].classList.add('isCorrect');
                    } else {
                        this.$parent.streakCount = 0;
                        this.$el.getElementsByClassName('tilePlaying')[0].classList.add('isIncorrect');
                    }
                        this.$el.getElementsByClassName('tilePlaying')[0].classList.toggle('tilePlaying');
                        this.isQuestion = false;
                        this.isHidden = false;
                        // this.$parent.$refs.audio.unMuteAudio('music')
                        // this.$parent.$refs.audio.playAudio('music')
                } else {
                    this.isHidden = true;
                    this.$parent.changeState('results');
                    console.log("the bonus Points are:"+points);
                }
            },
            onTrailerClick(category, value){
                this.bonusQuestion = this.bonusQuestions[category][this.qNum];
                this.bonusQuestion.points = value;
                this.bonusQuestion.category = category;
                this.bonusQuestion.correct = this.bonusQuestions[category][this.qNum].answer;
                this.$refs.questionScreen.videoCategory = category;
                this.$refs.questionScreen.changeState('video');
                this.$refs.questionScreen.setQuestion(this.bonusQuestion);
                this.isQuestion = true;
                this.hasTime = true;
            },
            resetTiles(){
               this.tiles =  this.$el.getElementsByClassName('tile');
                for(var i = 0; i< this.tiles.length; i++){
                    this.tiles[i].classList.remove('isIncorrect', 'isCorrect', 'tilePlaying');
                    this.tiles[i].classList.add('tileActive');
                }
                for (var i = 0; i < this.$refs.tile.length; i++) {
                    this.$refs.tile[i].tileActive = true;
                    this.$refs.tile[i].tilePlaying = false;
                }
            },
            playStreakSound(){
                // this.$parent.$refs.audio.playAudio('hit_streak')
            }
        },
        computed:{
            ...mapState ({
                questions: (state)=> state.questions,
            }),
            isStreaking: function(){
                if(this.$parent.streakCount>2){
                    if(this.hasTime){
                        return true;
                    }
                    this.hideStreak = true;
                    return false;
                } else{
                    return false;
                }
            },
            qNum:function(){
                if(this.$parent.isTesting){
                    return parseFloat(this.$parent.bonusNum);
                }
               return Math.round(Math.random(0,2));
            }
        },
        watch: {
            isStreaking: function (val) {
                val ? this.playStreakSound() : null
            }
        }
    }
</script>
<style>
.invisible{
    visibility:hidden;
}
</style>