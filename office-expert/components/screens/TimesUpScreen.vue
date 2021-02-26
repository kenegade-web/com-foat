<template>
        <div class="bg-cover lg:px-20 w-full h-full mx-auto flex flex-col absolute top-0 left-0 z-40" >
            <div class="w-5/6 px-10 mx-auto w-full h-full flex my-auto rounded-lg lg:px-20" style="max-height: 450px; max-width: 900px; background: linear-gradient(45.14deg, #AAA4D5 40.91%, #746EA4 78.24%);">
                <div class="flex flex-wrap mx-auto lg:py-5 py-2">
                    <!-- <div class="w-full ">
                        <img class="w-2/5 mx-auto z-20" style="" src="imgs/titles/xfinity.png">
                    </div> -->
                    <h1 class="text-3xl pt-4 lg:text-3xl text-white text-center mx-auto font-bold" v-if="this.$parent.$parent.questionsAnswered > 19">
                        You Cleared the Board!
                    </h1>
                     <h1 class="text-3xl pt-4 lg:text-3xl text-white text-center mx-auto font-bold" v-else>
                        You’re Outta Time!
                    </h1>
                    <p class="text-1xl lg:text-2xl leading-normal mt-2 text-white">
                    </p>
                    <p class="text-1xl lg:text-2xl text-center leading-normal mt-2 text-white  mx-auto">
                        This is your big chance to earn those Miles! The question is, how many of your {{ wagerablePoints }} points do you want to put on the line? 
                    </p>
                    <div class="w-full  mx-auto text-white text-center mt-2 relative  mx-auto">
                        <h4 class="h4">ENTER YOUR WAGER </h4>
                        <input v-model="wager" type="number" min="0" :max="wagerablePoints" ref="wagerInput" v-on:keyup.69="clearInput" class="block font-bold mx-auto px-5 pt-2 h-12 text-2xl  mt-4 mb-2 text-center text-gray-900 w-76" /><div class="bg-blue-500 w-4/5 lg:w-3/5 mx-auto mb-3 rounded" v-if="showError">Sorry, you can only wager up to  {{ wagerablePoints }} points.</div>
                    </div>
                    <div class="flex justify-around mx-auto w-full">
                        <button @click="optionClicked" class="trailer pill-button bg-black">SUBMIT</button>
                    </div>
                </div>
            </div>
        </div>
</template>

<script>

 
    export default {
        name:'TimesUpScreen',
        data(){
            return {
                wager:0,
                showError:false,
            }
        },
        computed:{
           wagerablePoints: function(){
                if (this.$parent.$parent.totalPoints <15){
                    return 15;
                } else {
                    return this.$parent.$parent.totalPoints;
                }
            } 
        },
        methods: {
            setWager(){
                if(this.wager>this.wagerablePoints){
                    this.showError = true;
                    this.wager = this.wagerablePoints;
                    return false;
                } else {
                     this.isWager = false; 
                     this.$parent.$refs.questionScreen.points = parseFloat(this.wager);
                     return true;
                 }
            },
            optionClicked(event){
                if(this.setWager()){
                    this.$emit('trailerClick', 'ray', parseFloat(this.wager) );
                    //this.$parent.$parent.$refs.audio.playAudio('button_click');
                }
            },
            clearInput(){
                this.$refs.wagerInput.value = '';
            }
        }
    }
</script>
