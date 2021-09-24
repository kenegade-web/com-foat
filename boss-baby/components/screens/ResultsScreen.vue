<template>
    <div v-bind:class="{ hidden: isHidden }"  class="relative flex-wrap flex h-full mx-auto w-full">
        <div class="absolute w-full h-full top-0 overflow-hidden z-10">
            <img class="absolute md:flex z-20 hidden" style="max-width: 245px; pointer-events:none; left: -0%; top: 58.5%; transform: translateY(-50%);" src="imgs/characters/boss-baby.png" />
            <img class="absolute top-0 md:flex z-10 hidden" style="max-width: 330px; pointer-events:none; right: 0px; top: 60%; transform: translateY(-50%);" src="imgs/characters/boss-girl.png" />
        </div>
        <div class="flex flex-col items-center justify-content-center  mx-auto text-center w-2/3 pt-2">
            <img class="my-2" style="max-width: 440px;" src="imgs/title.png" />
            <div class="bg-white bg-opacity-50 flex-col rounded-lg mt-4 z-20">

                <div class="w-3/5 mx-auto text-center py-3 mt-2 font-bold text-4xl text-black xfinity-brown-bold leading-tight text-shadow my-auto">
                        You finished the game with {{ this.$parent.finalPoints }} POINTS!
                    </div>
                <p class="w-4/5 mx-auto my-3 lg:text-2xl"><span v-if="this.$parent.bonusPoints > 0"> Plus, you received a time bonus of {{ $numberFormat.commatize(this.$parent.bonusPoints) }} points! </span>  With a final score of <strong>{{ $numberFormat.commatize(this.$parent.finalPoints) }} points</strong>, you earned <strong>{{ this.$parent.achievement }} Miles!</strong></p>

                <p class="w-3/5 mx-auto my-3 lg:text-2xl">
                <span v-if="this.$parent.finalPoints == 0">You know you can earn more, right?</span> 
                <span v-else>But did you know you can earn even more?</span> 
                Play again to see if you can get a higher score and earn all 300 Miles!</p>
                <div class="w-full flex justify-center mt-4 mb-8 z-20">
                    <button @click="$parent.changeState('reset')"  class='pill-button bg-yellow hover:bg-light-orange'>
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
