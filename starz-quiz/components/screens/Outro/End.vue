<template>
    <div
      class="" 
    >

        <div class="">
            <div class="flex justify-center text-white w-full" >
                <div class="my-auto w-full">
                    <!--<img class="mx-auto foat-logo" src="imgs/foato-logo.svg" alt="Xfinity Home">-->
                </div>
            </div>
            <div class="flex flex-wrap justify-center text-white mx-auto text-center" style="border-radius:20px" >
              <div class="p-6 bg-red flex justify-center w-full">
                    <h1 class="text-3xl lg:text-5xl uppercase">You're {{this.result.title}}</h1>
                </div>
                <div class="">
                <img class="show-splash" :src="this.result.image">
                </div>
                <div class="text-1xl lg:text-3xl"> <p> <strong> {{this.result.headline}}</strong></p>
                {{this.result.copy}}</div>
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