<template>
    <!-- <div class="frame w-full md:w-1/2 mx-auto bg-black lg:overflow-hidden" style="max-width:650px;">       -->
    <div class="h-screen w-full mx-auto bg-black" style="min-height: 830px; max-width:650px;">      
        <ScreensIntroStart v-if="this.stage == 1"/>
        <ScreensIntroInstructions class="z-10 bg-black" v-if="this.stage == 2"/>
        <ScreensOutroEnd v-if="this.stage == 5"/>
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
