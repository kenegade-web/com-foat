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
          <div class="flex w-2/5 lg:w-1/3 bg-black text-center rounded-full mx-2 h-full" style="font-size: 1.5rem;">
            <div class="m-auto pt-1 text-white">
            {{ this.score }} Miles
            </div>
          </div>
          <div class="bg-black flex px-3 rounded-full text-center w-2/5">
            <img @click = "showHint(0); keyIndex1=1" class="animated zoomIn mx-auto my-auto lg:w-10 cursor-pointer" :key="this.keyIndex1" :class="{'opacity-25':this.keyIndex1 == 1}" src="imgs/glass.svg" alt="">
            <img @click = "showHint(1); keyIndex2=6" class="animated zoomIn mx-auto my-auto lg:w-10 cursor-pointer" :key="this.keyIndex2" :class="{'opacity-25':this.keyIndex2 == 6 }" src="imgs/glass.svg" alt="">
            <img @click = "showHint(2); keyIndex3=11" class="animated zoomIn mx-auto my-auto lg:w-10 cursor-pointer" :key="this.keyIndex3" :class="{'opacity-25':this.keyIndex3== 11}" src="imgs/glass.svg" alt="">
            <!-- <img @click = "showHint()" class="animated zoomIn mx-auto my-auto lg:w-10 cursor-pointer" v-if="this.hints < 1" src="imgs/red-x.svg" alt="">
            <img @click = "showHint()" class="animated zoomIn mx-auto my-auto lg:w-10 cursor-pointer" v-if="this.hints < 2" src="imgs/red-x.svg" alt="">
            <img @click = "showHint()" class="animated zoomIn mx-auto my-auto lg:w-10 cursor-pointer" v-if="this.hints < 3" src="imgs/red-x.svg" alt=""> -->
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
             hintsClicked:[0, 0, 0],
             keyIndex1:0,
             keyIndex2:5,
             keyIndex3:10,
           }
        },
        computed:{
          score(){
            return Math.ceil(this.$store.state.game.score.total)
          },
          round(){
            return this.$store.state.game.round
          },
          hints(){
            return this.$store.state.game.hintsRemaining
          }
        },
        methods:{
          showHint(index){
            this.$store.dispatch('game/giveHint')
              this.hintsClicked[index] = 1
          }
        }
    }
</script>
