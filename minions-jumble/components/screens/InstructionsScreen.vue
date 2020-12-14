<template>

        <div :class="{ hidden: !isActive }"  class="relative flex-wrap flex h-full mx-auto w-full bg-cover lg:px-24 lg:bg-contain bg-center bg-no-repeat py-12 " style=" background-image: url(imgs/jumble/board-bg.png);">

            <div class="mx-auto relative rounded-lg lg:px-5 lg:py-1 ">
                <img class="mx-auto lg:mt-5 w-3/4 lg:w-11/12 mb-2" style="max-width: 900px;" src="imgs/jumble/titles/how-to-play.png" />
            </div>

            <div class="flex flex-wrap lg:text-2xl text-1xl max-w-3xl text-center text-white px-16 lg:px-10 mt-4 lg:w-10/12 mx-auto">
                
                <div class="hidden lg:flex">
                    Complete as many puzzles as you can before your time runs out. Use your keyboard to type out the right letter order. 
                </div>

                <div class="lg:hidden">
                    Click on the letters in the right order to spell out the missing word in the voice command. If you make a mistake, no problem. Just hit the Minion’s banana <img src="imgs/jumble/banana.png" class="inline" style="width: 25px; height: 39px;"> to clear the board. 
                </div>

                <div class="mx-auto mt-4"><b>TIP:</b> Each answer is the missing word in the clue.</div>

            </div>
            
            <div class="w-full mt-6 flex justify-center">
                
                <button @click="changeState('game')" class='pill-button minion-bg-blue'>
                    GOT IT, LET’S ROLL!   
                </button>
            </div>
        </div> 


</template>

<script>
    export default {
        mounted() {
            console.log('Component mounted.')
        },
        data(){
            return{
                isActive: false,
            }
        },
        methods:{
            changeState(newState){
                //this.$parent.$refs.gameScreen.focusInput();
                this.$parent.$refs.audio.playAudio('click')
                this.$parent.changeState(newState);
            }
        }
    }
</script>
