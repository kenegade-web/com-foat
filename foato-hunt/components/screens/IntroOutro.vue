<template>
    <div class="w-full max-w-6xl mx-auto my-auto "
    >      
        <ScreensIntroStart v-if="this.stage == 1"/>
        <ScreensIntroInstructions v-if="this.stage == 2"/>
        <ScreensIntroFeature v-if="this.stage == 3"/>
        <ScreensOutroEnd v-if="this.stage == 5"/>
        <div class="bg-blue-500 hover:bg-white hover:text-blue-500 lg:mt-6 mt-4 mx-auto pb-2 pill-button pt-3 text-2xl text-center text-white uppercase w-2/6" @click="nextFrame">{{buttonText}}</div>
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
          buttonText(){
            switch(this.stage){
              case 1:
              case 2:
                return "NEXT"
                break
              case 3: 
                return "I'M READY"
                break;
              case 5: 
                return "PLAY AGAIN"
                break;
            }
          },
          stage(){
            return  this.$store.state.game.introOutroStage
          }
        },
        watch:{
          
        },
        methods:{
          nextFrame(){
              this.$store.dispatch('game/nextFrame')
          }
        }
    }
</script>
<style lang="scss" scoped>
  .frame{
    height:70vh;
    @media screen and (min-height:715px) {
     margin-top:2%;
    }
  }
</style>