<template>
    <div
      class="py-2 lg:py-6" 
    >
        <div class="" v-if="this.perfectScore">
            <div class="flex justify-center text-white w-full" >
                <div class="w-1/5 my-auto">
                    <img class="float-right mr-2" style="max-width:140px;" src="/imgs/magnify_check.svg" alt="magnify-check">
                </div>
                <h3 class="w-1/3 text-6xl uppercase my-auto">You Did It!</h3>
            </div>
            <div class="flex justify-center text-white w-full" >
                <p class="text-1xl">You found all of the hidden itmes in record time without using any hints.  If anyone deserves 300 Miles, it's you!</p>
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
                return this.$store.state.game.score.total == 300 
            }
        },
        watch:{
         
        },
        methods:{

        }
    }
</script>
<style lang="scss" scoped>
  .frame{
    @media screen and (min-height:715px) {
     margin-top:2%;
    }
  }
</style>