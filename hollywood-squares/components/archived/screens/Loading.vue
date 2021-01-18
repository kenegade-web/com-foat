<template>
    <div
      class="flex w-full text-white flex justify-evenly py-2 bg-gray-100" :class="{ hidden: this.$parent.gameHidden }"
    >
      <div class="animated fadeIn z-10">
        <div class="absolute w-full h-full opacity-50 transition-opacity transition-colors"  style="transition-duration:1s" ></div>
      </div>
      <div class="flex justify-around lg:justify-end lg:w-1/2 w-full">
        <img :src="'imgs/loading/'+this.image" style="max-width:600px;" class="w-4/5 lg:w-full float-right my-auto" alt="" rel="preload">
      </div>
      <div class="flex lg:w-1/2 w-full">
        <div class="hidden lg:block w-1/5 lg:w-1/6 lg:pl-10 mt-16 lg:my-auto"><img src="imgs/lightbulb.svg" class="float-right" alt=""></div>
        <div class="w-3/4 pl-5 lg:pr-24 lg:text-3xl text-xfinity-blue my-auto" v-html="this.copy"></div>
      </div>
    </div>
    
</template>
<script>
    export default {
        props:{
        },
        computed:{
          copy(){
            return '<strong>Did you know?</strong> '+ this.$store.state.game.loadingBank[this.$store.state.game.currentPhoto].copy
          },
          image(){
            return this.$store.state.game.loadingBank[this.$store.state.game.currentPhoto].image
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