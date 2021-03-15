<template>
    
    <div v-bind:class="{ hidden: bgHide }"  class="relative flex-wrap flex h-full mx-auto w-full">
        <div class="absolute w-full h-full top-0 overflow-hidden z-10">
            <img class="absolute md:flex z-20 hidden" style="max-width: 290px; pointer-events:none; left: -0%; top: 58.5%; transform: translateY(-50%);" src="imgs/characters/michael.png" />
            <img class="absolute top-0 md:flex z-10 hidden" style="max-width: 800px; pointer-events:none; right: -2px; top: 83%; transform: translateY(-50%);" src="imgs/characters/michael-desk.png" />
        </div>
        <div class="flex flex-col items-center justify-content-center  ml-76 text-center w-2/3 pt-2 z-20">
            <img class="my-2" style="max-width: 230px;" src="imgs/title.png" />
            <div class="" v-if="stage=='intro1'">
                <p class="my-12 lg:text-2xl">You don’t have to be an expert on<br>The Office to ace this trivia!</p>
                 <div class="w-full flex justify-center mt-12 mb-32 z-20">
                    <button @click="buttonClick"  class='pill-button cursor-pointer bg-orange hover:bg-light-orange'>
                            START
                    </button>
                </div>
            </div>
            <div class="" v-else>
                <p class="my-8 lg:text-1xl lg:px-8">The faster you answer questions, the more points you earn. But don’t rush too much, because only right answers earn you points. You’ll also get chances to wager points and double your score!</p>
                <p class="my-8 lg:text-1xl">Complete the game with a high score to earn up to 300 Miles!</p>
                <div class="w-full flex justify-center mt-4 mb-32 z-20">
                    <button @click="buttonClick"  class='pill-button cursor-pointer bg-orange hover:bg-light-orange'>
                        PLAY THE GAME    
                    </button>
                </div>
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
                stage:'intro1'
            }
        },
        methods:{
            buttonClick(){
                // this.$parent.$refs.audio.playAudio('button_click');
                this.stage == 'intro1' ? (this.stage  = 'intro2', this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'music'})) :
                this.$parent.changeState('board');
            }
        },
        watch:{
            stage(){

            }
        }
        
    }
</script>
