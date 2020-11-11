<template>
    <div
      class="py-2 lg:py-6 overflow-hidden" 
    >
        <div class="">
            <div style="background-image: url('imgs/starz-logo.svg')"  class="flex flex-col justify-center text-white w-full lg:w-1/2" >
                   <div class=" w-full justify-center animated fadeIn"><h3 class="">Which POWER Book II: Ghost Character Are You?</h3></div>
                   <div class="w-full justify-center animated fadeIn"><div class="">If you lived in the world of POWER Book II: Ghost, who would you be? A queenpin trying to hold onto power? A DA willing to do anything to win? Find out with this quick quiz.</div><img class="instructions mx-auto px-10 lg:px-0" src="imgs/instructions/how-to-foato-3.png" alt=""></div>
                    <div class="w-/12">
                        <button class="text-red bg-white p-4 w-1/2" v-on:click="startQuiz"> TAKE THE QUIZ! </button>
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