<template>
    <div
      class="py-2 lg:py-6" 
    >
        <div class="">
            <div class="flex flex-col justify-center text-white" >
                <img class="mx-auto" src="imgs/starz-logo.svg" alt="STARZ logo">
                <div class="flex justify-center text-white mx-auto text-center mt-4 lg:mt-10 mb-2 lg:mb-0" >
                    Xfinity TV customers can enjoy premium STARZ content including originals, hit movies and more. Play an activity to explore STARZ obsessable series and for your chance to earn Miles.
                </div>
                <div class="my-auto w-full">
                  <img @click="nextFrame" class="mx-auto show-splash" src="imgs/ghost-splash.jpg" alt="Ghost Image">
                </div>
                   <div class="my-auto w-full">
                    <img class="mx-auto show-splash" src="imgs/ags-logo.png" alt="American Gods Image">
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
            nextFrame(){
              this.$store.dispatch('game/nextFrame')
          }
        }
    }
</script>
<style lang="scss" scoped>
    .show-splash{
            max-width: 650px;
        }
    @media screen and (max-height:600px) {
        .show-splash{
            max-width: 360px;
        }
    }
</style>