<template>
<div class="">

     <div style="" class="card h-65 mx-auto -mb-2 overflow-y-hidden relative z-10" ref="card" :data-category = "renderedCategory" :data-qid = "renderedQid" v-bind:class="{'cardActive':cardActive, 'cardPlaying':cardPlaying}" @click="onCardClick"  >
         <div class="absolute card-back mx-auto w-full mt-10 z-20 w-full" style="background-image:url('imgs/card-back.png')"></div>
         <div class="flex card-front mx-auto w-full mt-10 z-20 w-full" style="background-image:url('imgs/card-front.png')">
            <img class="-mt-5 absolute eval-icon h-12 mx-auto w-12 z-50" :class="{hidden:!isAnswered || !isCorrect}" src="imgs/correct.png" alt="">
            <img class="-mt-5 absolute eval-icon h-12 mx-auto w-12 z-50" :class="{hidden: !isAnswered || isCorrect}" src="imgs/incorrect.png" alt="">
            <span class="m-auto text-2xl z-30 text-center">{{answerText}}</span></div>
         <!-- <div class="absolute card-back mx-auto w-full mt-6 z-20"><img src="imgs/card-back.png" alt="card back"/></div> -->
         <!-- <div class="absolute card-front mx-auto w-full mt-6 z-20"><img src="imgs/card-front.png" alt="card front"/></div> -->
         <!-- <div class="absolute card-front mx-auto w-full mt-6 z-20"><img src="imgs/card-front.png" alt="card front"/><span class="absolute flex my-auto text-2xl z-30">This is text</span></div> -->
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
            this.setAnimations();
            this.cardFly.reverse();
            //this.flipCard();
            setTimeout(() => {
                this.state = 'setUp';
            }, 2000);
        },
        data(){
            return{
                    cardActive:true,
                    cardPlaying:false,
                    isAnswered: false,
                    isCorrect: false,
                    isIncorrect: false,
                    forward:false,
                    answerText:this.renderedText,
                    answerCorrect:this.renderedCorrect,
                    cardFly: gsap.timeline(),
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
                this.flipCard();
                //this.$parent.changeCards();
                this.isAnswered = true;
                this.isCorrect = this.answerCorrect;
                if(this.answerCorrect){
                    this.state = "correctClicked";
                } else{
                    this.state = "incorrectClicked";
                }   
            },

            flipCard(){
                let thisObj = this;
                gsap.to('.card', .5, {css:{rotationY:"+=90"}, onComplete:function(){
                    thisObj.toggleFace();
                    gsap.to('.card', .5, {css:{rotationY:"-=90"}});
                        thisObj.$parent.cardsHidden = thisObj.forward;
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
            setAnimations(){
                let thisObj = this;
                this.cardFly = gsap.to('.card-front', .66, {css:{marginTop: '180%'}, stagger: .4, ease:"back.in", onComplete:function(){
                    thisObj.$parent.shuffleAnswers()
                }})
                //return gsap;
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
                        thisObj.cardFly.play()
                    }, 3000)
                    setTimeout(function(){
                        thisObj.isAnswered = false;
                        thisObj.isCorrect = false;
                        thisObj.cardFly.reverse()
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
           
        }
    }
</script>

<style lang="scss" scoped>

    .pedestal{
        width: 230px;   
    }
    .card{
        width:155px;
    }
    .card-back, .card-front{
        backface-visibility:hidden;
        background-size: contain;
        height:235px;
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