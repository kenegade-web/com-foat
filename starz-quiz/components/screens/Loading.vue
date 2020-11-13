<template>
<!--
    <div
      class="frame flex flex-col w-full text-white flex justify-evenly py-2 bg-gray-100" :class="{ hidden: this.$parent.gameHidden }"
    >
      <div class="animated fadeIn z-10 bg-black">
        <div class="bg-black absolute w-full md:w-1/2 h-full opacity-50 transition-opacity transition-colors"  style="transition-duration:1s" ></div>
              <div class="flex lg:w-1/2 w-full justify-center">
        <div class="w-3/4 pl-5 lg:pr-24 lg:text-3xl text-white my-auto" ></div>
      </div>
      </div>
      -->
      <!--
      <div class="flex flex-col justify-around lg:justify-end lg:w-1/2 w-full bg-black">
        <img :src="'imgs/loading/'+this.image" style="max-width:600px;" class="w-4/5 lg:w-full float-right my-auto" alt="" rel="preload">
      </div> -->
    <div class="bg-black w-full h-screen">
    </div>
    
</template>
<script>
    export default {
        props:{
        },
        computed:{
          copy(){
            return this.$store.state.game.loadingBank[this.$store.state.game.currentQuestion].copy
          },
          image(){
            return this.$store.state.game.loadingBank[this.$store.state.game.currentQuestion].image
          }
        },
        watch:{
         
        },
        methods:{

        }
    }
</script>