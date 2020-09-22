<template>
    <div class="border-2 border-gray-600 rounded-full h-10 lg:h-12 px-1 lg:px-0 bg-white" style="min-width: 250px;">
        <div class="flex bg-white h-full rounded-full timer-inner w-100 justify-evenly">
            <div class="bg-blue-500 border-r-2 border-right border-blue-500 my-auto w-1/12 rounded-l-full" style="height: 80%;"></div>
            <div class="bg-blue-500 border-r-2 border-right border-blue-500 my-auto w-1/12" style="height: 80%;"></div>
            <div class="bg-blue-500 border-r-2 border-right border-blue-500 my-auto w-1/12" style="height: 80%;"></div>
            <div class="bg-blue-500 border-r-2 border-right border-blue-500 my-auto w-1/12" style="height: 80%;"></div>
            <div class="bg-blue-500 border-r-2 border-right border-blue-500 my-auto w-1/12" style="height: 80%;"></div>
            <div class="bg-blue-500 border-r-2 border-right border-blue-500 my-auto w-1/12" style="height: 80%;"></div>
            <div class="bg-blue-500 border-r-2 border-right border-blue-500 my-auto w-1/12" style="height: 80%;"></div>
            <div class="bg-blue-500 border-r-2 border-right border-blue-500 my-auto w-1/12" style="height: 80%;"></div>
            <div class="bg-blue-500 border-r-2 border-right border-blue-500 my-auto w-1/12" style="height: 80%;"></div>
            <div class="bg-blue-500 border-r-2 border-right border-blue-500 my-auto w-1/12" style="height: 80%;"></div>
            <div class="bg-blue-500 my-auto w-1/12 rounded-r-full" style="height: 80%;"></div>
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
                timeRemaining: 0,
                timeStart:Object,
                quizTimer: Object
           }
        },
        computed:{
           currentTimer(){
                return (parseFloat(this.currentTime)/parseFloat(this.timerInSec)) * 100;
           }
        },
        mounted() {
            console.log('currentTimer ' + parseInt(this.currentTimer) );
        },
        methods:{
          goTime() {
            this.timeStart = new Date().getTime()
            this.quizTimer = setInterval(this.setTimer, 1)
            this.focusInput()
          },
          setTimer() {
            const u = new Date().getTime()
            this.t = 60000 - (u - this.timeStart) // 1:30
            // this.t = 9000000 - (u - this.timeStart); // ~30min testing time
            const milliseconds = Math.floor((this.t / 10) % 100)
            const seconds = Math.floor((this.t / 1000) % 60)
            const minutes = Math.floor((this.t / 1000 / 60) % 60)
            this.elapsedTime = {
              total: this.t,
              minutes,
              seconds,
              milliseconds,
            }

            if (this.t > 0 && this.questions.length >= 1) {
              this.updateTime()
            } else {
              console.log('time up')
              this.stopTimer()
            }
          },
          updateTime() {
            
          },
          startTimer() {
            this.timerThread = setInterval(this.updateTime, 10)
          },
          stopTimer() {
            clearInterval(this.quizTimer)
          },
        }
    }
</script>
