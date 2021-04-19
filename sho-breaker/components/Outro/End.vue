<template>
    <div
      class="py-2 lg:py-6" 
    >
        <div class="" v-if="this.perfectScore">
            <div class="flex justify-center text-white w-full" >
                <div class="my-auto">
                    <img class="belt float-right mr-2"  src="imgs/championship-belt.png" alt="magnify-check">
                </div>
                <h3 class="text-3xl text-center lg:text-5xl uppercase my-auto">The 300 Mile Title!</h3>
            </div>
            <div class="flex justify-center text-white w-3/4 mx-auto text-center lg:mt-4" >
                <p class="xfinity-brown-light pb-4 text-2xl lg:text-3xl" style="border-radius:20px">You spotted every difference in record time – and without using any hints. If anyone deserves the championship belt, it’s you.</p>
            </div>
        </div>
        <div class="" v-else>
            <div class="flex justify-center text-white w-full" >
                <div class="my-auto w-full">
                    <img class="mx-auto foat-logo" src="imgs/spot-logo.svg" alt="Spot WWE">
                </div>
            </div>
            <div class="flex flex-wrap justify-center text-white w-3/4 mx-auto text-center py-1 lg:py-8 " style="border-radius:20px" >
                <h1 class="text-3xl lg:text-5xl uppercase">You earned {{this.score}} out of 300 Miles</h1>
                <p class="xfinity-brown-light text-1xl lg:text-3xl">We don’t want to say you got slammed by these photos, but you didn’t win the title belt either.<br><br>HINT: You can get a higher score by finding items faster and using fewer hints!</p>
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

    .belt-glass{
            max-width:300px;
        }
     @media screen and (max-height:400px) {
        .foat-logo{
            max-width: 210px;
        }
        .belt{
            max-width:70px;
        }
    }
    
</style>