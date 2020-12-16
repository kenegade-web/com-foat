<template>
        <div class="animated fadeIn">
            <div class="h-full flex flex-wrap flex-col justify-center text-white">
                <div class="w-full bg-black">
                    <img class="mx-auto flex-1 pt-4" src="imgs/starz-logo.svg" alt="STARZ logo">
                </div>
                <div style="flex:2" class="flex flex-col py-4 px-4 md:px-24 text-white mx-auto text-1xl bg-black w-full" >
                    <p class="flex-1">Xfinity TV customers can enjoy premium STARZ content including originals, hit movies, and more.</p>
                    <p class="flex-1 mt-4">Play an activity to explore STARZ obsessable series and for your chance to earn Miles.</p>
                </div>
                <div style="my-auto w-full" class="flex flex-col align-center my-auto w-full relative cursor-pointer">
                    <img style="max-width: 500px" class="w-full mx-auto show-splash " src="imgs/ag/overview.jpg" alt="American Gods Image" />
                    <div @click="chooseVersion('americangods')" class="vignette"> </div>
                </div>
                <div class="my-auto w-full">
                  <img @click="chooseVersion('power')" class="w-full mx-auto show-splash cursor-pointer" src="imgs/ghost-splash.jpg" alt="Ghost Image">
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
               window.scrollTo(0,0);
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
    @media screen and (max-height:630px) {
        // .show-splash{
        //     max-width: 350px;
        // }
        .logo{
            max-width: 200px;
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