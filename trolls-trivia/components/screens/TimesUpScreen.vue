<template>
        <div class="bg-cover px-20 w-full h-full mx-auto flex flex-col absolute top-0 left-0 z-10" >
            <div class="w-5/6 px-10 mx-auto w-full h-full flex my-auto rounded-lg lg:px-20" style="max-height: 450px; max-width: 900px; background: linear-gradient(45.14deg, #AAA4D5 40.91%, #746EA4 78.24%);">
                <div class="flex flex-wrap mx-auto lg:py-5 py-2">
                    <div class="w-full ">
                        <img class="w-2/5 mx-auto z-20" style="" src="/imgs/games/trivia/titles/xfinity.png">
                    </div>
                    <h1 class="text-2xl lg:text-3xl text-white text-center mx-auto font-bold">
                        You’re Outta Time!
                    </h1>
                    <p class="text-1xl lg:text-2xl leading-normal mt-2 text-white">
                    </p>
                    <p class="text-1xl lg:text-2xl text-center leading-normal mt-2 text-white  mx-auto">
                        This is your big chance to jump up the leaderboard! The question is, how many of your {{ wagerablePoints }} points do you want to put on the line? 
                    </p>
                    <div class="w-full  mx-auto text-white text-center mt-2 relative  mx-auto">
                        <h4 class="h4">ENTER YOUR WAGER </h4>
                        <input v-model="wager" type="number" min="0" :max="wagerablePoints" class="block font-bold mx-auto px-5 pt-2 h-12 text-2xl  mt-4 mb-2 text-center text-gray-900 w-76" /><div class="text-red-700 mb-3" v-if="showError">Sorry, you can only wager up to  {{ wagerablePoints }} points.</div>
                    </div>
                    <div class="flex justify-around mx-auto">
                        <button @click="optionClicked" data-category="ray" style="background-color: #C5254F;" class="trailer pt-2 pb-1 rounded-lg w-32 btn-blue text-white">SUBMIT</button>
                    </div>
                </div>
            </div>
        </div>
</template>

<script>

 
    export default {
        mounted() {

        },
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
                    this.$emit('trailerClick', event.currentTarget.dataset.category, parseFloat(this.wager) );
                }
            },
        }
    }
</script>
