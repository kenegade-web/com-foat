<template>
    <div
      class="flex w-full text-white flex justify-evenly py-2 lg:py-6 bg-gray-100" :class="{ hidden: this.$parent.gameHidden }"
    >
      <div class="animated fadeIn z-10">
        <div class="absolute w-full h-full opacity-50 transition-opacity transition-colors"  style="transition-duration:1s" ></div>
      </div>
      <div class="lg:w-1/2 w-full">
        <img src="/imgs/loading/1/image.png" class="float-right" alt="">
      </div>
      <div class="flex lg:w-1/2 w-full">
        <div class="w-1/6 pl-10 my-auto"><img src="/imgs/lightbulb.svg" class="float-right" alt=""></div>
        <div class="w-3/4 pl-5 text-blue-500 my-auto" v-html="this.copy"></div>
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