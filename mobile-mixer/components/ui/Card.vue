<template>
<div class="">
     <div :class="{'cursor-pointer': active}" class="relative card mt-4 mx-auto" :data-category = "renderedCategory" :data-qid = "renderedQid" @click="onCardClick"  >
         <div class="absolute card-back mx-auto w-full z-20 w-full" style="background-image:url('imgs/card-back.png')"></div>
         <div class="flex card-front mx-auto w-full z-20 w-full" style="background-image:url('imgs/card-front.png')">
            <img class="-mt-5 absolute eval-icon h-12 mx-auto w-12 z-50" :class="{hidden:!isAnswered || !isCorrect}" src="imgs/correct.png" alt="">
            <img class="-mt-5 absolute eval-icon h-12 mx-auto w-12 z-50" :class="{hidden: !isAnswered || isCorrect}" src="imgs/incorrect.png" alt="">
            <span class="m-auto text-2xl z-30 text-center">{{answerText}}</span>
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
            // gsap.set(['.card-front'], {css:{rotationY:-180}});
            gsap.set('.card-front', {css:{rotationY:0}});
            gsap.set('.card-back', {css:{rotationY:-180}});

            //this.flipCard();
            setTimeout(() => {
                this.state = 'setUp';
            }, 2000);
        },
        data(){
            return{
                    isCorrect: false,
                    isIncorrect: false,
                    forward:false,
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
                state:''
            }
        },
        methods:{
            onCardClick(event){
                if(this.active){
                    this.flipCard();
                    this.$emit('cardClicked', this.answerCorrect);
                    this.isAnswered = true;
                    this.isCorrect = this.answerCorrect;
                    if(this.answerCorrect){
                        //this.state = "correctClicked";
                    } else{
                        this.state = "incorrectClicked";
                    }   
                }
            },

            flipCard(){
                this.flips++
                let thisObj = this;
                gsap.to('.card', .5, {css:{rotationY:"90"}, onComplete:()=>{
                    thisObj.toggleFace();
                    gsap.to('.card', .5, {delay:.05, css:{rotationY:"0"},  onComplete:()=>{
                        this.$parent.flips++;
                        this.$emit('cardsFlipped')
                    }});
                }});
            },
            toggleFace(){
                if(this.forward){
                    gsap.set('.card-back', {css:{rotationY:-180}});
                    gsap.set('.card-front', {css:{rotationY:0}});
                } else {
                    gsap.set('.card-back', {css:{rotationY:0}});
                    gsap.set('.card-front', {css:{rotationY:-180}});
                }
                this.forward = !this.forward;
            },
        },
        watch:{
            state: function(){
                let thisObj = this;
                if(this.state == 'setUp'){
                    setTimeout(function(){
                        thisObj.isAnswered = false;
                        thisObj.flipCard()
                    }, 1000)
                }
                if(this.state == 'incorrectClicked'){
                    setTimeout(function(){
                        thisObj.isAnswered = false;
                        thisObj.isCorrect = false;
                        // thisObj.cardFly.reverse()
                        thisObj.state = 'flipCards'
                    }, 4500)
                }
                if(this.state == 'flipCards'){
                    setTimeout(function(){
                        thisObj.flipCard()
                    }, 2000)
                }
            }
        },
        computed:{
           active(){
               return this.$parent.clickable;
           }
        }
    }
</script>

<style lang="scss" scoped>


    .card{
        width:155px;
    }
    .card-back, .card-front{
        backface-visibility:hidden;
        background-size: contain;
        height:232px;
    }
    .eval-icon{
        margin-left:35%;
    }
    @media all and (min-width: 1001px) {
        // .card{
        //     height: 100px;
        //     width: 150px;
        // }
    }
</style>