<template>
    
    <div v-bind:class="{ hidden:  isHidden }"  class="relative flex-wrap flex h-full mx-auto w-full" style="">


        <div class="mx-auto relative mt-6 rounded-lg lg:px-5 lg:py-1 " style="background: linear-gradient(63.21deg, #746EA4 40.48%, #AAA4D5 100%);">
            <!-- <img class="mx-auto mt-5" style="max-width: 500px;" src="/imgs/title.png" /> -->
        </div>

        <div class="flex lg:text-2xl text-1xl max-w-3xl text-center  mt-4 lg:w-10/12 mx-auto">
            It’s time to get your Trolls Trivia on! But don’t just race against the clock, correct answers earn you bonus points. You can also wager points for the chance to double your score!
            <br>
            Complete the game with a high score to earn up to 300 Miles.
        </div>
        <div class="w-full flex justify-center">
            <button @click="$parent.changeState('instructions')" style="background-color: #746EA4;" class='pill-button mb-3 ml-4'>
                PLAY THE GAME    
            </button>
        </div>
    </div> 

</template>

<script>
    export default {
        mounted() {
            console.log('Mounted ')
        },
        data(){
            return{
                isHidden:false,
            }
        },
        methods:{

        },
        
    }
</script>
