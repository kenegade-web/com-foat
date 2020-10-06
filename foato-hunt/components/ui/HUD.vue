<template>

    <div
      class="w-full lg:h-auto bg-white flex justify-evenly text-1xl lg:text-3xl py-2 lg:py-6" :class="{ hidden: this.$parent.gameHidden }"
    >
      <div class="text-base uppercase font-bold text-black my-auto lg:text-2xl lg:pt-1">ROUND {{round}}</div>
      <div class="w-2/5">
        <UiTimer/>
      </div>
      <div class="text-center w-2/5">
        <div class="flex h-10 lg:h-12 justify-end">
          <div class="flex w-1/3 bg-black text-center rounded-full mx-2 h-full" style="font-size: 1.5rem;">
            <div class="m-auto pt-1 text-white">
            {{ this.score }} Miles
            </div>
          </div>
          <div class="bg-black flex px-3 rounded-full text-center w-2/5">
            <img @click = "showHint()" class="animated zoomIn mx-auto my-auto lg:w-10 cursor-pointer" v-if="this.hints > 2" src="imgs/glass.svg" alt="">
            <img @click = "showHint()" class="animated zoomIn mx-auto my-auto lg:w-10 cursor-pointer" v-if="this.hints > 1" src="imgs/glass.svg" alt="">
            <img @click = "showHint()" class="animated zoomIn mx-auto my-auto lg:w-10 cursor-pointer" v-if="this.hints > 0" src="imgs/glass.svg" alt="">
            <img @click = "showHint()" class="animated zoomIn mx-auto my-auto lg:w-10 cursor-pointer" v-if="this.hints < 1" src="imgs/red-x.svg" alt="">
            <img @click = "showHint()" class="animated zoomIn mx-auto my-auto lg:w-10 cursor-pointer" v-if="this.hints < 2" src="imgs/red-x.svg" alt="">
            <img @click = "showHint()" class="animated zoomIn mx-auto my-auto lg:w-10 cursor-pointer" v-if="this.hints < 3" src="imgs/red-x.svg" alt="">
          </div>
        </div>
      </div>
    </div>
    
</template>

<script>
    export default {
        props:{
            isStreaking:Boolean,
        },
        data () {
           return {
                battery:3,
                hints:3,
           }
        },
        computed:{
          score(){
            return Math.ceil(this.$store.state.game.score.total)
          },
          round(){
            return this.$store.state.game.round
          }
        },
        methods:{
          showHint(){
            console.log('hint')
              this.hints--
              this.$store.dispatch('game/giveHint')
          }
        }
    }
</script>
