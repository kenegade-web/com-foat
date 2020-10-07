<template>

    <div
      class="flex bg-xfinity-blue w-full text-white footer z-10 lg:py-6"
    >
      <div class="max-w-6xl mx-auto px-6 text-base text-white my-auto lg:text-2xl text-center" v-if="this.roundNew">LOADING THE NEXT HUNT<br>
        <ul class="flex justify-evenly w-48 mx-auto">
          <li class="rounded-full inline-block bg-white border w-6 h-6" :class="{'bg-xfinity-blue':(dot == 1)}"></li>
          <li class="rounded-full inline-block bg-white border w-6 h-6" :class="{'bg-xfinity-blue':(dot == 2)}"></li>
          <li class="rounded-full inline-block bg-white border w-6 h-6" :class="{'bg-xfinity-blue':(dot == 3)}"></li>
        </ul>
      </div>
      <div class="max-w-6xl mx-auto px-6 text-base text-white my-auto lg:text-3xl text-center" v-else-if="this.roundReady">HUNT LOADED!</div>
      <div class="footer-text max-w-6xl mx-auto px-6 text-base text-white my-auto text-center animated fadeIn" v-else v-html="copy"></div>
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
          },
          copy(){
            return this.$store.state.game.photoBank[this.$store.state.game.currentPhoto].copy
          }
        },
    }
</script>
<style lang="scss" scoped>
    .footer-text{
            font-size: 1.875rem;
        }
    @media screen and (max-height:600px) {
        .footer-text{
            font-size: 1.2rem;
        }
    }
</style>