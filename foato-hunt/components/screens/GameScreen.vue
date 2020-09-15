<template>
    <div
      class="bg-white md:mt-6 w-full w-5 h-8 lg:h-auto mt-3 text-white flex justify-evenly text-2xl lg:text-3xl" :class="{ hidden: this.$parent.gameHidden }"
    >
      <UiHud/>
    </div>
    
</template>

<script>
    export default {
        props:{
            isStreaking:Boolean,
        },
        data () {
           return {
                battery:3,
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
