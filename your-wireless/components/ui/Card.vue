<template>
<div class="">
     <div class="relative card mt-4 mx-auto cursor-pointer" :data-category = "renderedCategory" :data-qid = "renderedQid" @click="onCardClick"  >
         <div class="absolute card-back mx-auto w-full z-20 w-full" style="background-image:url('imgs/card-back.png')"></div>
         <div class="flex card-front mx-auto w-full z-20 w-full" style="background-image:url('imgs/card-front.png')">
            <img class="-mt-5 absolute eval-icon lg-8 h-8 lg:h-12 lg:w-12 mx-auto z-50" :class="{hidden:!isAnswered || !isCorrect}" src="imgs/correct.png" alt="">
            <img class="-mt-5 absolute eval-icon lg-8 h-8 lg:h-12 lg:w-12 mx-auto z-50" :class="{hidden: !isAnswered || isCorrect}" src="imgs/incorrect.png" alt="">
            <span :class="{'hidden': textHidden}" class="text-sm  lg:text-base m-auto z-30 text-center px-2" v-html="answerText"></span>
        </div>
    </div> 
</div>
</template>


<script>
    import {gsap} from "gsap";
    export default {
        props: {
            renderedCategory: String,
            renderedQuestion: String,
            renderedQid: String,
            renderedText: String,
            renderedCorrect: Boolean,
        },
        mounted(){
            // gsap.set('.card-front', {css:{rotationY:0}});
            // gsap.set('.card-;back', {css:{rotationY:-180}})
        },
        data(){
            return{
                    textHidden: true,
                    isCorrect: false,
                    isIncorrect: false,
                    isAnswered:false,
                    answerText:this.renderedText,
                    answerCorrect:this.renderedCorrect,
 	                qData:{
                    "category" : this.renderedCategory,
                    "qid" : this.renderedQid,
                    "question": this.renderedQuestion,
                    "options": this.renderedOptions,   
                    "points": this.renderedPoints,   
                    "correct": this.renderedCorrect,   
                },
                forward:this.$parent.forward,
                
            }
        },
        methods:{
            onCardClick(event){
                this.flipCard();
                this.$emit('cardClicked', this.answerCorrect, this.renderedText);
                this.isAnswered = true;
                this.isCorrect = this.answerCorrect;
            },

            flipCard(){
                let thisObj = this;
                console.log('flipping')
                gsap.to('.card', .5, {css:{rotationY:"90"}, onComplete:()=>{
                    thisObj.$emit('changeFace');
                    gsap.to('.card', .5, {delay:.05, css:{rotationY:"0"},  onComplete:()=>{
                         this.$emit('cardsFlipped');
                    }});
                }});
            },
        },
        watch:{
            forward(newState){
                 if(newState==true){
                    gsap.set('.card-back', {css:{rotationY:-180}});
                    gsap.set('.card-front', {css:{rotationY:0}});
                    this.$parent.clickable = false;
                } else {
                    gsap.set('.card-back', {css:{rotationY:0}});
                    gsap.set('.card-front', {css:{rotationY:-180}});
                    this.$parent.clickable = true;
                }              
            }
        },
        // computed:{
        // //    active(){
        // //        return this.$parent.clickable;
        // //    }
        // }
    }
</script>

<style lang="scss" scoped>


    .card{
        width:100px;
    
    }
    .card-back, .card-front{
        backface-visibility:hidden;
        background-size: contain;
        background-repeat: no-repeat;
        height:165px;
    }
    .eval-icon{
        margin-left:35%;
    }
    @media all and (min-width: 1001px) {
        .card{
            width:155px;
         }
         .card-back, .card-front{
            backface-visibility:hidden;
            background-size: contain;
            height:232px;
        }
    }
</style>