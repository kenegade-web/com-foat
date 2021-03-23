<template>
    <div class="w-full max-w-6xl mx-auto my-auto "
    >      
        <ScreensIntroStart v-if="this.stage == 1"/>
        <ScreensIntroInstructions class="z-10" v-if="this.stage == 2"/>
        <ScreensIntroFeature v-if="this.stage == 3"/>
        <ScreensOutroEnd v-if="this.stage == 5"/>
        <div class="pill-button relative bg-xfinity-red hover:bg-white hover:text-blue-500 mx-auto pt-2 pb-1 lg:pb-2 lg:pt-3 text-1xl lg:text-2xl text-center text-white uppercase w-1/2 z-20 border" @click="nextFrame">{{buttonText}}</div>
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
          score(){
            return this.$store.state.game.score.total
          },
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
                return this.score == 300 ?  "PLAY AGAIN" : "PLAY AGAIN TO EARN 300 MILES"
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