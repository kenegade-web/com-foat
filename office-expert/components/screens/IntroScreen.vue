<template>
    
    <div v-bind:class="{ hidden: bgHide }"  class="relative flex-wrap flex h-full mx-auto w-full" style="">

        <img class="absolute top-0 lg:flex z-20 hidden" style="max-width: 300px; pointer-events:none; left: -16%; top: 70%; transform: translateY(-50%);" src="imgs/trolls/1.png" />
        <img class="absolute top-0 lg:flex z-20 hidden" style="max-width: 300px; pointer-events:none; right: -19%; top: 68%; transform: translateY(-50%);" src="imgs/trolls/2.png" />

        <div class="mx-auto relative mt-6 rounded-lg lg:px-5 lg:py-1 " style="background: linear-gradient(63.21deg, #746EA4 40.48%, #AAA4D5 100%);">
            <img class="mx-auto mt-5" style="max-width: 430px;" src="imgs/title.png" />
            <img class="absolute top-0 lg:hidden" style="max-width: 87px; pointer-events:none; left: -70px; " src="imgs/trolls/1.png" />
            <img class="absolute top-0 lg:hidden" style="max-width: 100px; pointer-events:none; right: -70px;" src="imgs/trolls/2.png" />
        </div>

        <div class="flex lg:text-2xl text-1xl max-w-3xl text-center  mt-4 lg:w-10/12 mx-auto">
            It’s time to get your Trolls Trivia on! But don’t just race against the clock, correct answers earn you bonus points. You can also wager points for the chance to double your score! <br><br>Complete the game with a high score and earn up to 300 Miles.  
        </div>
        
        <div class="w-full flex justify-center">
            <button @click="buttonClick" style="background-color: #746EA4;" class='pill-button mb-3 ml-4'>
                PLAY THE GAME    
            </button>
        </div>
    </div> 
</template>

<script>
    export default {
        name:"IntroScreen",
        mounted() {
            console.log('Mounted ')
        },
        data(){
            return{
                resultRay: false,
                resultFrank:false,
                bgHide:false,
                errorText:'',
            }
        },
        methods:{
            buttonClick(){
                this.$parent.$refs.audio.playAudio('button_click');
                this.$parent.changeState('board');
            }
        },
        
    }
</script>
