<template>
    
    <div v-bind:class="{ hidden: bgHide }"  class="relative flex-wrap flex h-full mx-auto w-full">
        <div class="absolute w-full h-full top-0 overflow-hidden z-10">
            <img class="absolute lg:flex z-20 hidden" style="max-width: 290px; pointer-events:none; left: -0%; top: 58.5%; transform: translateY(-50%);" src="imgs/characters/michael.png" />
            <img class="absolute top-0 lg:flex z-20 hidden" style="max-width: 800px; pointer-events:none; right: -2px; top: 83%; transform: translateY(-50%);" src="imgs/characters/michael-desk.png" />
        </div>
        <div class="flex flex-col items-center justify-content-center  ml-76 text-center w-2/3 pt-2">
            <img class="my-2" style="max-width: 230px;" src="imgs/title.png" />
            <p class="my-3 lg:text-1xl">You don’t have to be an expert on The Office to ace this trivia!</p>
            <p class="my-3 lg:text-1xl">The faster you answer, the more points you earn. But don’t rush too much, because only right answers earn you points. You’ll also get chances to wager points and double your score!</p>
            <p class="my-3 lg:text-1xl">Complete the game with a high score to earn up to 300 Miles!</p>
            <div class="w-full flex justify-center mt-4 mb-32 z-20">
                <button @click="buttonClick"  class='pill-button bg-orange hover:bg-light-orange'>
                    PLAY THE GAME    
                </button>
            </div>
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
