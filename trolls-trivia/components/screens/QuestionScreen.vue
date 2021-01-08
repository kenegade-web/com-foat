<template>
        <div v-bind:class="{border_red_700:isWrong}" class="border-12 bg-center w-full mx-auto flex flex-col mt-4" style="" >
            <QuestionsFiftyFifty v-bind:class="{ hidden: !isFiftyFifty}" class="animated fadeIn"  ref="fiftyQuestion" 
                :renderedQuestion="questionText" 
                :renderedPoints="points" 
                :renderedOptions="answerOptions"
            @clicked="onOptionClick" />
            <QuestionsWager v-bind:class="{ hidden: !isWager }" class="animated fadeIn"   ref="wagerQuestion"
                :renderedQuestion="questionText" 
                :renderedPoints="points" 
                :renderedOptions="answerOptions"
                :renderedCorrect="correctAnswer"
                :renderedCategory="category"
            @clicked="onOptionClick"/>
            <QuestionsVideo v-bind:class="{ hidden: !isVideo }" class="animated fadeIn" ref="video"
                :renderedVideo="videoCategory" @clicked="onNextClick"/>
            <QuestionsBonus v-bind:class="{ hidden: !isBonus }" class="animated fadeIn"    ref="bonusQuestion"
                :renderedQuestion="questionText" 
                :renderedPoints="points" 
                :renderedOptions="answerOptions"
            @clicked="onOptionClick"/>
        </div>
</template>

<script>

    // import FiftyFifty from './question-screens/FiftyFifty.vue';
    // import Wager from './question-screens/Wager.vue';
    // import Video from './question-screens/Video.vue';
    // import Bonus from './question-screens/Bonus.vue';

    export default {
        name:"QuestionScreen",
        data(){
            return {
                isFiftyFifty: false,
                isWager: false,
                isVideo:false,
                isBonus:false,
                isCorrect:false,
                isWrong:false,
                points:0,
                questionText:"",
                category:"",
                img1:"",
                img2:"",
                answerOptions:[],
                correctAnswer:0,
                videoCategory:'',
            }
        },
        // components: {
        //         FiftyFifty,
        //         Wager,
        //         Video,
        //         Bonus
        // },
        methods: {
            changeState(state){
                        this.isBonus = this.isVideo = this.isFiftyFifty = this.isWager = false;
                switch(state){
                    case "fifty":
                        this.isFiftyFifty = true;
                        this.$refs.fiftyQuestion.questionChosen = true;
                        break;
                    case "wager":
                        this.isWager = true;
                        this.$parent.$parent.timerPaused = true;
                        this.$refs.wagerQuestion.questionChosen = true;
                        this.$parent.$parent.$refs.audio.playAudio('bonus');
                        break;
                    case "video":
                        this.$refs.video.setVideo();
                        this.isVideo = true;
                        break;
                    case "bonus":
                        this.isBonus = true;
                        this.$refs.bonusQuestion.questionChosen = true;
                        break;

                }
            },
            setQuestion(qData){
                this.category = qData.category;
                this.questionText = qData.question;
                this.answerOptions =qData.options;
                if(this.$parent.isStreaking){
                    this.points = Math.round(qData.points*2);
                } else{
                    this.points = qData.points;
                }
                this.correctAnswer = qData.correct;
                this.$parent.$parent.gaData.qid = qData.qid;
            },
            onOptionClick(choice){

                this.$parent.$parent.gaData.response = this.answerOptions[choice][1];
                this.$parent.$parent.gaData.value = 0;

                console.log('made to option');

                let thisObj = this;

                setTimeout(function(){
                    if(choice == thisObj.correctAnswer){
                        thisObj.$parent.$parent.numCorrect++
                        // this.gtm.push({'event':'tileClick','category':this.category, 'result':'correct', 'question':this.questionText , 'clicked':choice});
                        thisObj.$emit('answerClick', 'correct', thisObj.points);
                        thisObj.$parent.$parent.gaData.value = 1;
                    } else if(thisObj.isWager || thisObj.isBonus){
                        // this.gtm.push({'event':'tileClick','category':this.category, 'result':'incorrect', 'question':this.questionText, 'clicked':choice});
                        thisObj.$emit('answerClick', 'wrong', -thisObj.points);
                    } else {
                        // this.gtm.push({'event':'tileClick','category':this.category, 'result':'incorrect', 'question':this.questionText, 'clicked':choice});
                        thisObj.$emit('answerClick', 'wrong', 0);
                    }
                }, 1000);

                // if(choice == this.correctAnswer){
                //     this.$parent.$parent.numCorrect++
                //     // this.gtm.push({'event':'tileClick','category':this.category, 'result':'correct', 'question':this.questionText , 'clicked':choice});
                //     this.$emit('answerClick', 'correct', this.points);
                //     this.$parent.$parent.gaData.value = 1;
                // } else if(this.isWager || this.isBonus){
                //     // this.gtm.push({'event':'tileClick','category':this.category, 'result':'incorrect', 'question':this.questionText, 'clicked':choice});
                //     this.$emit('answerClick', 'wrong', -this.points);
                // } else {
                //     // this.gtm.push({'event':'tileClick','category':this.category, 'result':'incorrect', 'question':this.questionText, 'clicked':choice});
                //     this.$emit('answerClick', 'wrong', 0);
                // }
                // this.$parent.$parent.pushGa();
                // this.changeState();
            },
            onNextClick(){
                this.changeState('bonus');
            }

        }
    }
</script>
