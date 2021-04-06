<template>
        <div class="bg-cover lg:px-20 w-full h-full mx-auto flex flex-col absolute top-0 left-0 z-40" >
            <div class=" px-10 mx-auto w-full h-full flex flex-col rounded-lg lg:px-20" style="max-height: 450px;">
                <div class= "-mb-12 bg-black border-4 border-orange-500 mt-6 mx-auto p-4 rounded-full z-20">
                    <img v-if="this.$parent.$parent.questionsAnswered > 19" class="mx-auto z-20 rounded-full bg-green" style="max-width:100px;" src="imgs/clock.png">
                    <img v-else src="imgs/clock.png" class="bg-black mx-auto rounded-full z-20" style="width: 72px;">
                </div>
                <div class="flex flex-wrap justify-center mx-auto lg:py-5 py-2 bg-white bg-opacity-50" style="border-radius:10px;">
                    <div class="w-3/4 mt-5">
                        <h1 class="text-3xl pt-4 lg:text-4xl text-black font-atw-bold text-shadow text-center mx-auto font-bold" v-if="this.$parent.$parent.questionsAnswered > 19">
                            You Cleared the Board!
                        </h1>
                        <h1 class="text-5xl pt-4 lg:text-5xl text-black text-center mx-auto font-atw-bold" v-else>
                            Time's Up
                        </h1>
                        <p class="text-1xl text-center leading-normal mt-2 mx-auto">
                            But you’ve got one more chance to score big and prove you’re Dwight Schrute-caliber Regional Manager material. The question is, how many of your {{ wagerablePoints }} points do you want to risk?
                        </p>
                         <div class="w-full mx-auto text-black text-center relative">
                            <h4 class="mt-4 text-2xl text-gray-800">ENTER POINTS</h4>
                            <input v-model="wager"  type="number" min="0" ref="wagerInput" v-on:keydown="checkInput" :max="wagerablePoints" class="block border font-bold mb-2 mt-1 mx-auto pb-1 pt-1 px-5 rounded shadow text-2xl text-center text-gray-800 w-60" />
                            <div class="text-red-800 w-4/5 lg:w-3/5 mx-auto rounded" v-if="showError">Sorry, you can only wager up to  {{ wagerablePoints }} points.</div>
                        </div>

                        <div class="flex justify-around mx-auto w-full mb-2">
                            <button @click="optionClicked" class="mt-4 pill-button bg-orange hover:bg-light-orange">SUBMIT</button>
                        </div>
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
                letterKeyCodes:[69, 107, 188, 109, 190],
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
                    this.theError = "Sorry, you can only wager up to "+  this.wagerablePoints + " points.";
                    this.wager = this.wagerablePoints;
                } else if (this.wager<0){ 
                    this.showError = true;
                    this.theError = "Really? Wagering negative points? Interesting.  Let's make that "+this.wager+" a 0.";
                    this.wager = 0;
                } else {
                    if(this.wager == ''){
                        this.wager = 0;
                    }
                     this.isWager = false; 
                     this.$parent.points = parseFloat(this.wager);
                     return true;
                }
            },
            optionClicked(event){
                if(this.setWager()){
                    const random = Math.round(Math.random())
                    
                    this.$emit('trailerClick', 'office', parseFloat(this.wager) );
                    //this.$parent.$parent.$refs.audio.playAudio('button_click');
                }
            },
            clearInput(){
                this.$refs.wagerInput.value = '';
            },
             checkInput(e){
                    console.log(this.letterKeyCodes.indexOf(e.keyCode))
                    console.log(e.keyCode)
                if (this.letterKeyCodes.indexOf(e.keyCode)>=0) {
                console.log('badket'+e.keyCode)
                    e.preventDefault();
                }
            }
        }
    }
</script>
