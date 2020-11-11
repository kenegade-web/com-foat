<template>
    <div
      class="py-2 lg:py-6" 
    >

        <div class="">
            <div class="flex justify-center text-white w-full" >
                <h3> TEST </h3>
                <div class="my-auto w-full">
                    <!--<img class="mx-auto foat-logo" src="imgs/foato-logo.svg" alt="Xfinity Home">-->
                </div>
            </div>
            <div class="flex flex-wrap justify-center text-white w-3/4 mx-auto text-center py-1 lg:py-8 " style="border-radius:20px" >
                <h1 class="text-3xl lg:text-5xl uppercase">You're {{this.result}}</h1>
                <p class="xfinity-brown-light text-1xl lg:text-3xl">You got off to a great start, but you can get a higher score by finding more items, using fewer hints or finishing faster!<br><br>Play again to earn up to 300 Miles.</p>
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
             copy: '<strong>Did you know?</strong> The Base Home System is a great option for smaller homes with one to two entrances. '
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