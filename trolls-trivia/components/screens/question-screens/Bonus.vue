<template>
    <div class="absolute top-0 left-0 h-full w-full mx-auto flex flex-col bg-center bg-no-repeat" style="background-size: 100%; background-image:url('imgs/ui/questions-bg.png')">
            
            <div class="flex flex-wrap my-auto w-3/4 mx-auto">
                <div class=" pt-1 mx-auto lg:mt-10 rounded-lg" style="background: linear-gradient(63.21deg, #746EA4 40.48%, #AAA4D5 100%);">
                    <h1 class="font-bold font-sanvito text-white px-5 text-3xl lg:text-5xl mx-auto">{{ renderedPoints }} POINTS</h1>
                </div>
                <div v-html="renderedQuestion" class="leading-snug mt-8 text-1xl lg:text-2xl text-blue w-10/12 text-center mx-auto"></div>
                <div class="flex justify-center mt-5 mx-auto" v-if="questionChosen">

                <button  v-for="(item, index) in renderedOptions" :key="item.name" class="text-center mx-2 lg:mx-3 animated rotateInDownLeft"  @click="optionClicked" :data-index="index">
                    <div v-bind:style="{ 'background-image': 'url(imgs/questions/' + item[0] + '.png)' }" class="w-24 h-24 lg:w-36 lg:h-36 bg-center bg-cover mx-auto mb-2" ref="icon"></div>
                    <div class="text-1xl lg:text-2xl text-blue w-25 leading-none" v-html="item[1]"></div>
                </button>
                
                </div>
            </div>

        </div>
</template>

<script>
    export default {
        name:"Bonus",
        props: {      
            renderedQuestion: String,
            renderedOptions: Array,
            renderedPoints: Number,
            renderedCorrect: Number,
        },
        mounted() {

        },
        data(){
            return {
                questionChosen:false,
            }
        },
        methods:{
            optionClicked(event){
                this.$emit('clicked', event.currentTarget.dataset.index);
                this.showCorrect(event.currentTarget.dataset.index);
            },
            showCorrect(selection){

                let thisObj = this;
                var index = this.$parent.correctAnswer;

                if(selection != this.$parent.correctAnswer){
                    this.$refs.icon[selection].classList.add('incorrecthighlight','animated','tada');
                    setTimeout(function(){ 
                        thisObj.$refs.icon[selection].classList.remove('incorrecthighlight','animated','tada');
                    }, 900);
                    this.$parent.$parent.$parent.$refs.audio.playAudio('incorrect');
                } else{
                    this.$parent.$parent.$parent.$refs.audio.playAudio('trill_up');
                }

                this.$refs.icon[index].classList.add('correcthighlight', 'animated','bounce');
                
                setTimeout(function(){ 
                    thisObj.$refs.icon[index].classList.remove('correcthighlight', 'animated','bounce');
                }, 900);
                
            },
        }

    }
</script>
