<template>
    <div
      class="frame relative flex flex-wrap w-full bg-xfinity-red text-white flex justify-evenly"  ref="frame" :class="{ hidden: this.$parent.gameHidden }"
    >      
      <ScreensLoading v-if="roundNew" class="animated fadeIn z-50"/>
      <UiRoundEndOverlay class="z-30" :class="{'bounceOut slow': this.roundTransition}" v-if="roundEnd"/>
      <UiGameStartCountdown v-if="!playing"/>
      <div class="animated fadeIn z-10" v-if="roundEnd">
        <div class="absolute w-full h-full opacity-50 transition-opacity transition-colors" :class="{'opacity-100 bg-gray-100': this.roundTransition, 'bg-gray-800':!this.roundTransition}" style="transition-duration:1s" ></div>
      </div>
      <img class="absolute w-16 z-20" :src="'imgs/red-x.svg'" v-if="this.error" :style="'top:'+xspot.y+ '; left:'+xspot.x +';'">
      <div class="md:w-1/2 w-full bg-xfinity-red my-auto">
        <UiPhoto class="animated bounceInLeft float-right lg:mr-2" :key="componentKey" :class="{ hidden: !playing || roundNew}" version=1 @badClick="frameTopOffset" style="max-width:950px" />
      </div>
      <div class="md:w-1/2 w-full bg-xfinity-red my-auto">
        <UiPhoto class="animated bounceInRight lg:ml-2" :key="componentKey" :class="{ hidden: !playing || roundNew }" version=2  @badClick="frameTopOffset" style="max-width:950px" />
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
             roundTransition: false,
             componentKey: 0,
            }
        },
        computed:{
          playing(){
            return this.$store.state.game.playing
          },
          xspot(){
            return this.$store.state.game.xspot
          },
          error(){
            return this.$store.state.game.error
          },
          roundEnd(){
            return this.$store.state.game.gameState == 'roundEnd'
          },
          roundNew(){
            return this.$store.state.game.gameState == 'roundNew'
          },
          gameEnd(){
            return this.$store.state.game.gameState == 'gameEnd'
          },
          roundSuccess(){
            return this.$store.state.game.roundSuccess
          },
          currentPhoto(){
            return this.$store.state.game.currentPhoto
          }
        },
        watch:{
          roundEnd:function(val){
            // val ? setTimeout(() => {
            //   this.roundTransition = true
            // }, 2000) : null
          },
          currentPhoto:function(){
            this.componentKey += 1;
            console.log('rerender - frame')
            this.roundTransition = false
              //this.$forceUpdate();
              // this.reRenderPhoto()
          }

        },
        methods:{
          frameTopOffset(){
            // 2*this.$refs.frame.offsetTop;
            this.$store.dispatch('game/setFrameOffSet', (this.$refs.frame.offsetTop))
            
            //this.$store.commit('game/ERROR_SET_FRAMETOP', (this.$refs.frame.offsetTop))
            // this.$store.state.game.frameTop = 2*this.$refs.frame.offsetTop;
          }
        }
    }
</script>
<style lang="scss" scoped>
  .frame{
    height:85vh;
    }
  @media screen and (min-height:400px) {
    height:80vh;
  }
</style>