<template>
    <div
      class="" 
    >
        <div class="">
            <div class="h-full flex flex-wrap justify-center text-white" style="background: #3F3E3E;">
                <div class="w-full bg-black">
                    <img class="mx-auto flex-1 pt-4" src="imgs/starz-logo.svg" alt="STARZ logo">
                </div>
                <div style="flex:2" class="flex flex-col py-6 px-4 md:px-24 text-white mx-auto text-1xl bg-black" >
                    <p class="flex-1">Xfinity TV customers can enjoy premium STARZ content including originals, hit movies, and more.</p>
                    <p class="flex-1 mt-4">Play an activity to explore STARZ obsessable series and for your chance to earn Miles.</p>
                </div>
                <div class="my-auto w-full">
                  <img @click="chooseVersion('power')" class="w-full mx-auto show-splash cursor-pointer" src="imgs/ghost-splash.jpg" alt="Ghost Image">
                </div>
                   <div style="background-color: #3F3E3E; flex:2; align-items: center; justify-content: center" class="flex flex-col align-center my-auto w-full text-center py-4 px-6">
                   <h4 class="mb-2"> COMING SOON: </h4>
                    <img  class="mx-auto" src="imgs/ags-logo.png" alt="American Gods Image" style="max-width:220px;">
                    <!-- <img @click="chooseVersion('americangods')" class="mx-auto" src="imgs/ags-logo.png" alt="American Gods Image" style="max-width:220px;"> -->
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

        methods:{
          chooseVersion(version){
              this.$store.dispatch('game/gameVersion', version)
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
            max-width: 350px;
        }
    }
    .bg-image{
     background-size: contain;
    }
    @media screen and (min-width:500px){
        .bg-image{
            background-size: cover;
        }
    }
</style>