<template>
        <div class="" >
            <div class="flex justify-center text-white w-full animated fadeInUpBig" >
                <div class="my-auto w-full">
                    <!--<img class="mx-auto foat-logo" src="imgs/foato-logo.svg" alt="Xfinity Home">-->
                </div>
            </div>
            <div class="flex flex-wrap justify-center text-white mx-auto animated fadeIn faster" style="background:#3f3e3e" ref="frame">
              <div class="p-2 flex justify-center w-full md:py-6" :class="{ 'bg-red': gameVersion == 'power', 'bg-purple' : gameVersion == 'americangods'}">
                    <div v-if="gameVersion == 'power'"><h1 class="text-2xl md:text-4xl">You're {{this.result.title}}</h1></div>
                    <div v-else><h1 class="text-2xl md:text-4xl">Your soulmate is {{this.result.title}}</h1></div>
                </div>
                <div class="">
                <img :src="this.result.image" class="md:mt-6 w-full border border-gray-900" style="max-width:430px;">
                </div>
                <div class="p-4 md:px-12 text-1xl"> 
                    <p class="pb-6 text-2xl"> <strong> {{this.result.headline}}</strong></p>
                    <p class="pb-4">{{this.result.copy}}<p>
                    <p>{{this.result.tag}}</p>
                </div>
                    <div class="md:w-1/2 m-auto text-center mb-10">
                        <button class="btn rounded bg-white m-auto px-8 py-3" :class="{ 'text-red': gameVersion == 'power', 'text-purple' : gameVersion == 'americangods'}" v-on:click="resetQuiz">PLAY AGAIN
                        </button>
                    </div>
            </div>
                  
        </div>
</template>
<script>
    export default {
        props:{
        },
        mounted(){
            this.$store.dispatch('game/audioStop', 'music');
            this.$store.dispatch('game/audioPlay', 'reveal');
        },
        data () {
           return { 
           }
        },
        computed:{
            /*
            perfectScore(){
                  return Math.round(this.$store.state.game.score.total) == 300 
            },
            */
            result() {
                return this.$store.state.game.result
            },
            score(){
                return this.$store.state.game.score
                 //return Math.round(this.$store.state.game.score.total)
             },
            gameVersion(){
                return this.$store.state.game.gameVersion
            }
        },
        watch:{
         
        },
        methods:{
            resetQuiz(){

                setTimeout((e) => {
                    this.$refs.frame.classList.add('fadeOut')
                }, 500);
                setTimeout((e) => {
                    window.scrollTo(0,0)
                    this.$store.dispatch('game/resetQuiz');            
                },1000);

            //     setTimeout((e) => {
            //       window.scrollTo(0,0)
            //       if (!this.outro){
            //           this.$refs.frame.classList.add('fadeIn')
            //           this.$refs.frame.classList.remove('fadeOut')
            //       }
            //   }, 1800);
                
            }
        }
    }
</script>
