<template>
    <div class="w-full md:w-1/2 bg-black m-auto">      
        <ScreensIntroStart v-if="this.stage == 1"/>
        <ScreensIntroInstructions class="z-10" v-if="this.stage == 2"/>
        <!--<ScreensIntroFeature v-if="this.stage == 3"/>-->
        <ScreensOutroEnd v-if="this.stage == 5"/>
        <!--<div class="pill-button relative bg-xfinity-blue hover:bg-white hover:text-blue-500 mx-auto pt-2 pb-1 lg:pb-2 lg:pt-3 text-1xl lg:text-2xl text-center text-white uppercase w-2/6 z-20" @click="nextFrame">{{buttonText}}</div>-->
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
              case 3: 
                return "I'M READY"
                break;
              case 5: 
                return "PLAY AGAIN"
                break;
            }
          },
          stage(){
            console.log(this.$store.state.game.introOutroStage)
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