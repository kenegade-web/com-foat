<template>
        <div v-bind:class="{ hidden: isHidden }" class="bg-cover px-20 w-full h-full mx-auto flex flex-col absolute top-0 left-0 z-10" style="background-color: #201d27d9;">
            <div class="w-5/6 px-10 mx-auto w-full h-full flex my-auto rounded-lg lg:px-20" style="max-height: 450px; max-width: 900px; background: linear-gradient(45.22deg, #B3E9C5 40.91%, #E3EDE6 78.24%);">
                <div class="relative flex flex-wrap mx-auto lg:py-5 py-2">
                  <img class="absolute top-0 z-20 w-32 lg:w-48" style="pointer-events:none;  left: -23%; top: 70%; transform: translateY(-50%);" src="/imgs/games/trivia/trolls/1.png" />
                  <img class="absolute top-0 z-20 w-32 lg:w-48 " style="pointer-events:none;  right: -23%; top: 70%; transform: translateY(-50%);" src="/imgs/games/trivia/trolls/2.png" />
                    <div class="w-full text-white rounded-lg text-center py-3 font-bold text-3xl my-auto" style="background: linear-gradient(57.94deg, #746EA4 40.48%, #AAA4D5 100%);">
                       FINAL SCORE: {{ this.$parent.finalPoints }} POINTS
                    </div>
                    <p class="text-1xl lg:text-2xl text-center leading-normal mt-2 mx-auto">
                            <span v-if="this.$parent.totalPoints > 50">Way to go!</span> You finished the game with {{ $numberFormat.commatize(this.$parent.totalPoints) }} points! <span v-if="this.$parent.bonusPoints > 0"> Plus, you got a time bonus of {{ $numberFormat.commatize(this.$parent.bonusPoints) }} points for a final score of <strong>{{ $numberFormat.commatize(this.$parent.finalPoints) }} points</strong>!</span>  That earned you <strong>{{ this.$parent.achievement }} Miles</strong>. Check where this puts you on the leaderboard.
                            <br>
                            <br>
                            If you’re not number one, hurry back here to play again. We know you have the Xfinity knowledge it takes to rise to the top – now you just need the speed!
                        </span>
                       
                    </p>
                    <div class="w-full mt-auto flex justify-center">
                        <button @click="$parent.changeState('leaderboard')" class='text-1xl text-white w-2/5 pt-2 pb-1 my-auto mr-2 minion-bg-blue text-white mb-3'>
                            CHECK LEADERBOARD    
                        </button>
                        <!-- <button @click="playAgain()" style="background-color: #746EA4;" class='text-1xl text-white w-2/5 pt-1 pb-2 my-auto ml-2 mb-3 text-white'> -->
                        <button @click="$parent.changeState('reset')" style="background-color: #746EA4;" class='text-1xl text-white w-2/5 pt-2 pb-1 my-auto ml-2 mb-3 text-white'>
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
                imgAssetString:"/imgs/results/",
            }
        },
        methods:{

            playAgain(){
                window.location = '/games/trivia/';
            },
        },
        computed:{

        },

    }
</script>
