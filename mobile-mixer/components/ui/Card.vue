<template>
<div class="">

     <div style="" class="card h-56 ml-12 -mb-3 mx-auto overflow-y-hidden relative z-10" ref="card" :data-category = "renderedCategory" :data-qid = "renderedQid" v-bind:class="{'cardActive':cardActive, 'cardPlaying':cardPlaying}" @click="onCardClick"  >
         <div class="absolute card-back mx-auto w-full mt-6 z-20" style="background:url('/imgs/card-back.png')"></div>
         <!-- <div class="absolute card-back mx-auto w-full mt-6 z-20"><img src="imgs/card-back.png" alt="card back"/></div> -->
         <div class="absolute card-front mx-auto w-full mt-6 z-20"><img src="imgs/card-front.png" alt="card front"/><span class="absolute flex my-auto text-2xl z-30">This is text</span></div>
         <!-- <div class="absolute card-front mx-auto w-full mt-6 z-20"><img src="imgs/card-front.png" alt="card front"/><span class="absolute flex my-auto text-2xl z-30">This is text</span></div> -->
    </div> 
    <img class="absolute pedestal mx-auto z-0" src="imgs/pedestal.png" alt="pedestal"/>
</div>
</template>


<script>
    import { TweenMax, Power4 } from "gsap";
    export default {
        props: {
            renderedCategory: String,
            renderedQuestion: String,
            renderedQid: String,
            renderedOptions: Array,
            renderedPoints: Number,
            renderedCorrect: Number,
        },
        mounted(){
            this.isTouch = ("touchstart" in document.documentElement);
            TweenMax.set('.card-front', {css:{rotationY:-180}});
        },
        data(){
            return{
                    cardActive:true,
                    cardPlaying:false,
                    isCorrect: false,
                    isIncorrect: false,
                    isTouch : false,
                    forward:true,
	                qData:{
                    "category" : this.renderedCategory,
                    "qid" : this.renderedQid,
                    "question": this.renderedQuestion,
                    "options": this.renderedOptions,   
                    "points": this.renderedPoints,   
                    "correct": this.renderedCorrect,   
                },
            }
        },
        methods:{
            onCardClick(event){
                this.flipCard(event.currentTarget);
                if(this.cardActive){
                    this.$emit('clicked', this.qData, this.questionType);
                    this.cardActive = false;
                    this.cardPlaying = true;
                    console.log('got here');
                }
            },
            // onMouseDown (e){
            //     TweenMax.to('.card', 1, {css:{rotationY:"+=180"}, onComplete:this.enableUI});
            //     TweenMax.to('.card', 1, {css:{z:"-=100"}, yoyo:true, repeat:1});
            // },

            flipCard(currentTarget){
                TweenMax.to(currentTarget, .5, {css:{rotationY:"+=90"}, onComplete:this.toggleFace(currentTarget)});
                TweenMax.to(currentTarget, .5, {delay:.5, css:{rotationY:"+=90"}});
            },
            toggleFace (currentTarget){
                console.log()
                if(this.forward){
                    TweenMax.set(currentTarget.querySelector('.card-back'), {css:{rotationY:-180}});
                    TweenMax.set(currentTarget.querySelector('.card-front'), {css:{rotationY:0}});
                } else {
                    TweenMax.set(currentTarget.querySelector('.card-back'), {css:{rotationY:0}});
                    TweenMax.set(currentTarget.querySelector('.card-front'), {css:{rotationY:-180}});
                }
                this.forward = !this.forward;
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
        width:130px;
    }
    .card-back, .card-front{
        backface-visibility:hidden,
    }

    @media all and (min-width: 1001px) {
        // .card{
        //     height: 100px;
        //     width: 150px;
        // }
    }
</style>