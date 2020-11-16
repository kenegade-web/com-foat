<template>
        <div class="">
            <div class="flex justify-center text-white w-full animated fadeInUpBig" >
                <div class="my-auto w-full">
                    <!--<img class="mx-auto foat-logo" src="imgs/foato-logo.svg" alt="Xfinity Home">-->
                </div>
            </div>
            <div class="flex flex-wrap justify-center text-white mx-auto" style="background:#3f3e3e" >
              <div class="p-2 bg-red flex justify-center w-full md:py-6">
                    <h1 class="text-2xl md:text-4xl">You're {{this.result.title}}</h1>
                </div>
                <div class="">
                <img :src="this.result.image" class="md:mt-6 w-full border border-gray-900" style="max-width:430px;">
                </div>
                <div class="p-4 md:px-12 text-1xl"> 
                    <p class="pb-6 text-2xl"> <strong> {{this.result.headline}}</strong></p>
                    <p class="pb-4">{{this.result.copy}}<p>
                    <p>{{this.result.tag}}</p>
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
             }
        },
        watch:{
         
        },
        methods:{

        }
    }
</script>
<style lang="scss" scoped>
    .foat-logo{
            max-width: 450px;
        }

    .magnifying-glass{
            max-width:140px;
        }
     @media screen and (max-height:400px) {
        .foat-logo{
            max-width: 250px;
        }
        .magnifying-glass{
            max-width:70px;
        }
    }
    @media screen and (max-height:600px) {
        .foat-logo{
            max-width: 300px;
        }
    }
    
</style>