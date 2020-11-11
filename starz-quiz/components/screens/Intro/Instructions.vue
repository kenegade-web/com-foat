<template>
    <div
      class="py-2 lg:py-6 overflow-hidden" 
    >
        <div class="bg-black w-full">
            <div style="background-image: url('imgs/ghost-lg.jpg')"  class="flex flex-col justify-center text-white w-full md:w-1/2" >
                   <div class=" w-full justify-center animated fadeIn"><h2 class="">Which POWER Book II: Ghost Character Are You?</h2></div>
                   <div class="w-full justify-center animated fadeIn"><div class="">If you lived in the world of POWER Book II: Ghost, who would you be? A queenpin trying to hold onto power? A DA willing to do anything to win? Find out with this quick quiz.</div><img class="instructions mx-auto px-10 lg:px-0" src="imgs/instructions/how-to-foato-3.png" alt=""></div>
                    <div class="w-1/2 m-auto text-center">
                        <button class="btn rounded text-red bg-white m-auto p-2" v-on:click="startQuiz"> TAKE THE QUIZ! </button>
                    </div>
            </div>
        </div>
    </div>
    
</template>
<script>
    export default {
        props:{
        },
        data () {
           return { 
           
            }
        },
        computed:{
        },
        watch:{
         
        },
        methods:{
            startQuiz(){
                this.$store.dispatch('game/startGame');
            }
        }
    }
</script>
<style lang="scss" scoped>
    @media screen and (max-height:480px) {
        .instructions{
            max-width: 1800px;
        }
    }
    @media screen and (max-height:600px) {
        .instructions{
            max-width: 270px;
        }
    }
</style>