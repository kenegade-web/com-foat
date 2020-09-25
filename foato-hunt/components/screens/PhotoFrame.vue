<template>
    <div
      class="frame relative flex w-full text-white flex justify-evenly py-2 lg:py-6 " ref="frame" :class="{ hidden: this.$parent.gameHidden }"
    >
      <img class="absolute w-16 z-20" :src="'/imgs/red-x.svg'" v-if="this.error" :style="'top:'+xspot.y+ '; left:'+xspot.x +';'">
      <UiGameStartCountdown v-if="!playing"/>
      <div class="lg:w-1/2 w-full bg-gray-900">
        <UiPhoto class="animated slideInLeft" :class="{ hidden: !playing }" :photoId = "currentPhoto" version=1 @badClick="frameTopOffset" />
      </div>
      <div class="lg:w-1/2 w-full bg-gray-900">
        <UiPhoto class="animated slideInRight" :class="{ hidden: !playing }" :photoId = "currentPhoto" version=2  @badClick="frameTopOffset" />
      </div>
      <UiFooter v-if="playing"/>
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
          currentPhoto(){
            return this.$store.state.game.currentPhoto
          },
          playing(){
            return this.$store.state.game.playing
          },
          xspot(){
            return this.$store.state.game.xspot
          },
          error(){
            return this.$store.state.game.error
          }
        },
        methods:{
          frameTopOffset(){
            // 2*this.$refs.frame.offsetTop;
            this.$store.commit('game/ERROR_SET_FRAMETOP', (this.$refs.frame.offsetTop))
            // this.$store.state.game.frameTop = 2*this.$refs.frame.offsetTop;
          }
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