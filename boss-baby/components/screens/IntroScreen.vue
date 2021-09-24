<template>
    
    <div v-bind:class="{ hidden: bgHide }"  class="relative flex-wrap flex h-full mx-auto w-full">
        <div class="absolute w-full h-full top-0 overflow-hidden z-10">
            <img class="absolute md:flex z-20 hidden" style="max-width: 245px; pointer-events:none; left: -0%; top: 58.5%; transform: translateY(-50%);" src="imgs/characters/boss-baby.png" />
            <img class="absolute top-0 md:flex z-10 hidden" style="max-width: 330px; pointer-events:none; right: 0px; top: 60%; transform: translateY(-50%);" src="imgs/characters/boss-girl.png" />
        </div>
        <div class="flex flex-col items-center justify-center mx-auto pt-12 text-center z-20">
            <img class="mt-4 mb-8" style="max-width: 460px;" src="imgs/title.png" />
            <div class="" v-if="stage=='intro1'">
                <p class="lg:text-2xl max-w-2xl">Our latest quiz lets you prove you’re the boss<br>– the Video/Entertainment Boss!</p>
                 <div class="w-full flex justify-center mt-12 mb-32 z-20">
                    <button @click="buttonClick"  class='pill-button cursor-pointer bg-yellow hover:bg-light-orange'>
                            START
                    </button>
                </div>
            </div>
            <div class="" v-else>
                <p class="w-3/5 mx-auto my-8 lg:text-2xl lg:px-8">The faster you answer, the more points you earn. But only correct answers earn points, so don’t be afraid to take baby steps. And look out on wager questions for a chance to double your score.</p>
                <p class="w-2/4 mx-auto my-8 lg:text-2xl">Be the boss of this quiz – and you can earn up to 300 Miles!</p>
                <div class="w-full flex justify-center mt-4 mb-32 z-20">
                    <button @click="buttonClick"  class='pill-button cursor-pointer bg-yellow hover:bg-light-orange'>
                        GET BUSY   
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
