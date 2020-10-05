<template>
    <div class="relative border-4 bg-black border-gray-700 rounded-full h-10 lg:h-12 px-1 lg:px-0 overflow-hidden" style="min-width: 250px; max-width:450px">
        <div class="flex h-full rounded-full timer-inner w-100 justify-evenly">
            <div class="bg-none border-r-2 border-right border-white my-auto z-20 rounded-l-full" style="height: 60%; width:10%"></div>
            <div class="bg-none border-r-2 border-right border-white my-auto z-20" style="height: 60%; width:10%"></div>
            <div class="bg-none border-r-2 border-right border-white my-auto z-20" style="height: 60%; width:10%"></div>
            <div class="bg-none border-r-2 border-right border-white my-auto z-20" style="height: 60%; width:10%"></div>
            <div class="bg-none border-r-2 border-right border-white my-auto z-20" style="height: 60%; width:10%"></div>
            <div class="bg-none border-r-2 border-right border-white my-auto z-20" style="height: 60%; width:10%"></div>
            <div class="bg-none border-r-2 border-right border-white my-auto z-20" style="height: 60%; width:10%"></div>
            <div class="bg-none border-r-2 border-right border-white my-auto z-20" style="height: 60%; width:10%"></div>
            <div class="bg-none border-r-2 border-right border-white my-auto z-20" style="height: 60%; width:10%"></div>
            <div class="bg-none my-auto z-20 rounded-r-full" style="height: 60%; width:10%"></div>
        </div>  
            <div class="absolute bg-blue-500 h-full z-10 top-0" :style="'width: ' + parseInt(this.timerWidth) + '%'"></div>
    </div>  
</template>

<script>
    export default {
        data () {
           return {
                timeStart:Object,
                gameTimer: null
           }
        },
        computed:{
          timerRunning(){
            return this.$store.state.game.timerRunning
          },
          timeRemaining(){
            return this.$store.state.game.timeLeft
          },
          totalTime(){
            return this.$store.state.game.timeTotal
          },
          timerWidth(){
            return Math.round((this.timeRemaining/this.totalTime)*100)
          },
          gameState(){
            return this.$store.state.game.gameState
          }
        },
        mounted() {
          console.log('currentTimer:' + this.timeRemaining );
          //this.goTime()
        },
        watch:{
            timeRemaining:function(val){
              
                val == 0 && this.gameState == 'playing' ? (this.$store.dispatch('game/timerZero'), console.log('timercall:' + this.gameState)) : null
            },
        },
        methods:{
          // goTime() {
          //   this.gameTimer = setInterval(this.countdown, 1000)
          // },
          // countdown() {
          //   this.$store.commit('game/COUNTDOWN')
          // },
          // stopTimer() {
          //   clearInterval(this.gameTimer)
          // },
        }
    }
</script>
