<template>

    <div
      class="flex bg-blue-500 w-full text-white py-2 lg:py-4 footer z-10" :class="{ hidden: this.$parent.gameHidden }"
    >
      <div class="max-w-6xl mx-auto px-6 text-base text-white my-auto lg:text-2xl lg:pt-1 text-center" v-if="this.roundNew">LOADING THE NEXT HUNT<br>
        <ul class="flex justify-evenly w-48 mx-auto">
          <li class="rounded-full inline-block bg-white border w-6 h-6" :class="{'bg-blue-500':(dot == 1)}"></li>
          <li class="rounded-full inline-block bg-white border w-6 h-6" :class="{'bg-blue-500':(dot == 2)}"></li>
          <li class="rounded-full inline-block bg-white border w-6 h-6" :class="{'bg-blue-500':(dot == 3)}"></li>
        </ul>
      </div>
      <div class="max-w-6xl mx-auto px-6 text-base text-white my-auto lg:text-2xl lg:pt-1 text-center" v-else-if="this.roundReady">HUNT LOADED!<br>
        <!-- <ul class="flex justify-evenly w-48 mx-auto">
          <li class="rounded-full inline-block bg-white border w-6 h-6" :class="{'bg-blue-500':(dot == 1)}"></li>
          <li class="rounded-full inline-block bg-white border w-6 h-6" :class="{'bg-blue-500':(dot == 2)}"></li>
          <li class="rounded-full inline-block bg-white border w-6 h-6" :class="{'bg-blue-500':(dot == 3)}"></li>
        </ul> -->
      </div>
      <div class="max-w-6xl mx-auto px-6 text-base text-white my-auto lg:text-2xl lg:pt-1 text-center animated fadeIn" v-else>{{copy}}</div>
    </div>
    
</template>

<script>
    export default {
        props:{
            isStreaking:Boolean,
        },
        mounted(){
          this.dotCycle = setInterval(()=>{
            this.dot++
            this.dot == 4 ? this.dot = 1 : null
          }, 333)
        },
        data () {
           return {
                copy:"Xfinity Home Indoor / Outdoor Cameras have easy self-installation – customers can hook them up at their convenience.",
                dot:1,
                dotCycle:null,
           }
        },
        computed:{
          roundNew(){
            return this.$store.state.game.gameState == 'roundNew'
          },
          roundReady(){
            return this.$store.state.game.gameState == 'roundReady'
          }
        },
    }
</script>
<style lang="scss" scoped>
  .footer{
      bottom:-50px;
 }
</style>