<template>
  <div class="w-full background" :class="{ 'bg-image': gameVersion == 'power', 'bg-gradient' : gameVersion == 'americangods'}">
    <div class=" w-full mx-auto bg-black h-screen" style="max-width:650px;">      
        <ScreensIntroChoose v-if="this.stage == 1"/>
        <ScreensIntroQuizStart class="z-10 bg-black" v-if="this.stage == 2 || this.stage == 3"/>
        <ScreensOutroEnd v-if="this.stage == 5"/>
    </div>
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
          stage(){
            return  this.$store.state.game.introOutroStage
          },
          gameVersion(){
            return this.$store.state.game.gameVersion
          },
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
