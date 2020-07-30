<template>
<div class="">

     <div style="" class="card mx-auto" :data-category = "renderedCategory" :data-qid = "renderedQid" v-bind:class="{'cardActive':cardActive, 'cardPlaying':cardPlaying}" @click="onCardClick"  >
         <div class="card-back mx-auto"><img src="imgs/card-back.png" alt="card back/"></div>
    </div> 
    <img class="pedestal mx-auto" src="imgs/pedestal.png" alt="pedestal"/>
</div>
</template>


<script>

    export default {
        props: {
            renderedCategory: String,
            renderedQuestion: String,
            renderedQid: String,
            renderedOptions: Array,
            renderedPoints: Number,
            renderedCorrect: Number,
        },
        data(){
            return{
                    cardActive:true,
                    cardPlaying:false,
                    isCorrect: false,
                    isIncorrect: false,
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
                if(this.cardActive){
                    this.$emit('clicked', this.qData, this.questionType);
                    this.cardActive = false;
                    this.cardPlaying = true;
                    console.log('got here');
                }
            }
        },
        computed:{
           
        }
    }
</script>

<style lang="scss" scoped>

    .pedestal{
        width: 250px;    
    }
    .card{
        width:300px
    }

    @media all and (min-width: 1001px) {
        // .card{
        //     height: 100px;
        //     width: 150px;
        // }
    }
</style>