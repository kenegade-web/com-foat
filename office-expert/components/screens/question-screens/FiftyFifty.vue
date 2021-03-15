<template>
        <div class=" mx-auto flex flex-col bg-center bg-no-repeat"> 
            <div class="flex flex-wrap my-auto w-3/4 mx-auto">
                <div class=" pt-1 mx-auto rounded-lg">
                    <h1 class="font-bold font-atw-bold text-shadow text-black px-5 text-1xl lg:text-5xl mx-auto">{{ renderedPoints }} POINTS</h1>
                </div>
                <div class=" bg-white bg-opacity-50" style="border-radius:10px;">
                    <div v-html="renderedQuestion" class="w-3/4 leading-snug mt-8 text-1xl lg:text-2xl text-black text-center mx-auto mb-8"></div>
                    <div class="flex justify-center mt-5 mx-auto pb-12" v-if="questionChosen" style="align-items:baseline;">
                        <button  v-for="(item, index) in renderedOptions" :key="item.name" class="text-center mx-2 lg:mx-5 animated" v-bind:class="{ 'mx-10 zoomInDown': !options4, 'zoomInUp mx-2 lg:mx-5': options4 }" @click="optionClicked" :data-index="index">
                            <div ref="icon" v-bind:style="{ 'background-image': 'url(imgs/questions/'+ item[0] + '.png)'}"  class="bg-black bg-contain lg:bg-auto bg-center bg-no-repeat border-4 border-orange-500 h-24 lg:h-36 lg:w-36 mb-2 mx-auto rounded-full w-24"></div>
                            <div class="text-1xl  text-black w-25 leading-none" v-html="item[1]"></div>
                        </button>
                    </div>
                </div>
            </div>

        </div>
</template>

<script>
    export default {
        name:"FiftyFifty",
        props: {      
            renderedQuestion: String,
            renderedOptions: Array,
            renderedPoints: Number,
        },
        mounted() {

        },
        data(){
            return{
                questionChosen:false,
            }
        },
        methods:{
            optionClicked(event){

                let thisObj = this;
                thisObj.$emit('clicked', event.currentTarget.dataset.index);
                this.showCorrect(event.currentTarget.dataset.index);

            },
            showCorrect(selection){

                let thisObj = this;
                var index = this.$parent.correctAnswer;
                if(selection != this.$parent.correctAnswer){
                    this.$refs.icon[selection].classList.add('incorrecthighlight','animated','jello');
                    this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'incorrect'})
                    setTimeout(function(){ 
                        thisObj.$refs.icon[selection].classList.remove('incorrecthighlight','animated','jello');
                    }, 900);
                    //this.$parent.$parent.$parent.$refs.audio.playAudio('incorrect');
                } else{
                    this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'correct'})
                    //this.$parent.$parent.$parent.$refs.audio.playAudio('trill_up');
                }

                this.$refs.icon[index].classList.add('correcthighlight', 'animated','bounce');
                
                setTimeout(function(){ 
                    thisObj.$refs.icon[index].classList.remove('correcthighlight', 'animated','bounce');
                }, 900);
                
            },
        },
        computed:{
            options4:function(){
                if(this.renderedOptions.length > 2){
                    return true;
                } else {
                    return false;
                }
            }
        }
    }
</script>
<style>
.correcthighlight{
    border: 3px solid #60f560;
    border-radius: 100%;
    box-shadow:0 0 10px #2ddc60;
}
.incorrecthighlight{
    @apply rounded-full border-4 border-red-600;
    box-shadow:0 0 10px #c5254f;
}
</style>