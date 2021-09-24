<template>

     <div v-bind:class="{ hidden: isHidden }" class="flex-wrap flex h-full mx-auto w-full relative" style=" min-height: 375px;">
        <UiHUD v-bind:class="{ invisible: isQuestion || !hasTime }" ref="hud" :isStreaking="isStreaking"/>
        <ScreensTimesUpScreen v-bind:class="{ hidden: hasTime }" ref="timesUpScreen" @trailerClick="onTrailerClick"></ScreensTimesUpScreen>
        <div v-bind:class="{ invisible: isQuestion || !hasTime }" style="min-width: 550px;" class="grid grid-cols-5 gap-1 lg:text-2xl text-1xl text-center mx-auto px-8 lg:px-0 z-30">
            <UiTile class="animated flip shadow" ref="tile" v-for="i in boardQuestions"  :key="boardQuestions[i]"  :renderedCategory="i.category"  :renderedQuestion="i.question" :renderedOptions="i.options" :renderedPoints="i.points" :renderedQid="i.qid" :renderedCorrect="i.answer" @clicked="onTileClick" />
        </div>
        
        <div class="w-full mt-auto flex justify-center z-30">
            <ScreensQuestionScreen v-bind:class="{ hidden: !isQuestion || !hasTime}" ref="questionScreen" @answerClick="onAnswerClick"></ScreensQuestionScreen>
        </div>
        <div class="absolute w-full h-full top-0 overflow-hidden z-10">
            <img class="absolute md:flex z-20 hidden" style="max-width: 230px; pointer-events:none; left: 0; top:69.7%; transform: translateY(-50%);" src="imgs/characters/boss-shadow.png" />
            <img class="absolute top-0 md:flex z-20 hidden" style="max-width: 240px; pointer-events:none; right: -2%; top: 69%; transform: translateY(-50%);" src="imgs/characters/tina-shadow.png" />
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
                bonusQuestion: {},
                boardQuestions:[],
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
                return sourceArray.slice(0, 20);
            },
            generate(){
                this.boardQuestions = this.shuffle(this.questions)
            },
            onTileClick(qData, qType){
                
                this.isQuestion = true;
                this.isModal = true;
                this.$refs.questionScreen.changeState(qType);
                this.$refs.questionScreen.setQuestion(qData);
                this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'buttonClick'})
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
                        // this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'incorrect'})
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
                const randomNum = Math.round(Math.random()*this.$store.state.bonus[category].length)
                this.bonusQuestion = this.bonusQuestions[category][randomNum];
                this.bonusQuestion.category = category;
                this.bonusQuestion.correct = this.bonusQuestions[category][randomNum].answer;
                this.$refs.questionScreen.videoCategory = category;
                this.$refs.questionScreen.bonusValue = value;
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
                bonusQuestions: (state)=> state.bonus,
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
               return 0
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