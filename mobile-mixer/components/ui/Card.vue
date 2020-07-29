<template>
     <div style="" class="card lg:mb-2 board-card bg-white bg-center bg-no-repeat bg-cover" :data-category = "renderedCategory" :data-qid = "renderedQid" v-bind:class="{'cardActive':cardActive, 'cardPlaying':cardPlaying}" @click="onCardClick"  ></div> 
</template>

<style lang="scss" scoped>

    .card{
        height: 60px; 
        width: 92px;    
    }

    @media all and (min-width: 1001px) {
        .card{
            height: 100px;
            width: 150px;
        }
    }
</style>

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
