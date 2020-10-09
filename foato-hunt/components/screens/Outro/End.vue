<template>
    <div
      class="py-2 lg:py-6" 
    >
        <div class="" v-if="this.perfectScore">
            <div class="flex justify-center text-white w-full" >
                <div class="w-1/5 my-auto">
                    <img class="magnifying-glass float-right mr-2"  src="imgs/magnify_check.svg" alt="magnify-check">
                </div>
                <h3 class="w-1/3 text-5xl lg:text-6xl uppercase my-auto">You Did It!</h3>
            </div>
            <div class="flex justify-center text-white w-3/4 mx-auto text-center mt-4 lg:mt-10" >
                <p class="xfinity-brown-light py-4 text-2xl lg:text-3xl" style="border-radius:20px">You found all of the hidden items in record time without using any hints. If anyone deserves 300 Miles, it’s you!</p>
            </div>
        </div>
        <div class="" v-else>
            <div class="flex justify-center text-white w-full" >
                <div class="my-auto w-full">
                    <img class="mx-auto foat-logo" src="imgs/foato-logo.svg" alt="Xfinity Home">
                </div>
            </div>
            <div class="flex flex-wrap justify-center text-white w-3/4 mx-auto text-center py-1 lg:py-8 " style="border-radius:20px" >
                <h1 class="text-3xl lg:text-5xl uppercase">You earned {{this.score}} out of 300 Miles</h1>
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
            perfectScore(){
                return true
                return Math.round(this.$store.state.game.score.total) == 300 
            },
             score(){
                 return Math.round(this.$store.state.game.score.total)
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