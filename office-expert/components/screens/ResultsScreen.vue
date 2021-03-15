<template>
    <div v-bind:class="{ hidden: isHidden }"  class="relative flex-wrap flex h-full mx-auto w-full">
        <div class="absolute w-full h-full top-0 overflow-hidden z-10">
            <img class="absolute lg:flex z-20 hidden" style="max-width: 290px; pointer-events:none; left: -0%; top: 58.5%; transform: translateY(-50%);" src="imgs/characters/michael.png" />
        </div>
        <div class="flex flex-col items-center justify-content-center  ml-76 text-center w-2/3 pt-2">
            <img class="my-2" style="max-width: 230px;" src="imgs/title.png" />
            <div class="bg-white bg-opacity-50 flex-col rounded-lg mt-4 z-20">

                <div class="w-3/5 mx-auto text-center py-3 font-bold text-4xl text-black font-atw-bold text-shadow my-auto">
                        You finished the game with {{ this.$parent.finalPoints }} POINTS!
                    </div>
                <p class="w-4/5 mx-auto my-3 lg:text-1xl"><span v-if="this.$parent.bonusPoints > 0"> Plus, you received a time bonus of {{ $numberFormat.commatize(this.$parent.bonusPoints) }} points! </span>  With a final score of <strong>{{ $numberFormat.commatize(this.$parent.finalPoints) }} points</strong>, you earned <strong>{{ this.$parent.achievement }} Miles!</strong></p>

                <p class="w-3/5 mx-auto my-3 lg:text-1xl">
                <span v-if="this.$parent.finalPoints == 0">You know you can earn more, right?</span> 
                <span v-else>But did you know you can earn even more?</span> 
                Play again to see if you can get a higher score and earn all 300 Miles!</p>
                <div class="w-full flex justify-center mt-4 mb-8 z-20">
                    <button @click="$parent.changeState('reset')"  class='pill-button bg-orange hover:bg-light-orange'>
                        PLAY AGAIN    
                    </button>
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
            return{
                isHidden: true,
                imgAssetString:"imgs/results/",
            }
        },
        methods:{
            playAgain(){
                window.location = '/';
            },
        },
        computed:{

        },

    }
</script>
