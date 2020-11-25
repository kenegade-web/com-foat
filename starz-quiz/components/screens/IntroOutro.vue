<template>
    <div class="h-screen w-full mx-auto bg-black" style="min-height: 830px; max-width:650px;">      
        <ScreensIntroChoose v-if="this.stage == 1"/>
        <ScreensIntroQuizStart class="z-10 bg-black" v-if="this.stage == 2 || this.stage == 3"/>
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
