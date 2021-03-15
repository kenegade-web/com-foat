<template>
     <div style="" class="tile lg:mb-2 board-tile bg-white bg-center bg-no-repeat bg-cover" :data-category = "renderedCategory" :data-qid = "renderedQid" v-bind:class="{'tileActive':tileActive, 'tilePlaying':tilePlaying}" @click="onTileClick"  :style="{ backgroundImage: `linear-gradient(180deg, rgb(247, 247, 247) -12%, rgba(255, 254, 255, 0) 24%, rgba(255, 255, 255, 0) 85%, rgb(247, 247, 247) 117%), url('imgs/tiles/` + renderedCategory + `.png')` }" ></div> 
</template>

<style lang="scss" scoped>

    .tile{
        height: 60px; 
        width: 92px;    
    }

    @media all and (min-width: 1001px) {
        .tile{
            height: 100px;
            width: 150px;
        }
    }
</style>

<script>

    export default {
        name:'Tile',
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
                    tileActive:true,
                    tilePlaying:false,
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
            onTileClick(event){
                if(this.tileActive){
                    this.$emit('clicked', this.qData, this.questionType);
                    
                    this.tileActive = false;
                    this.tilePlaying = true;
                    console.log('got here');
                }
            }
        },
        computed:{
            questionType: function(){
                if (this.renderedPoints==100){
                    return "wager";
                } else {
                    return "fifty";
                }
            }
        }
    }
</script>
