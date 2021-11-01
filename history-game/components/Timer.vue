<template>
    <div class="relative bg-gray-900  w-11/12 h-1 px-1 lg:px-0 overflow-hidden w-2/3 mx-auto rounded-full">
      <p>Answers Drop In</p>
        <div class="flex h-full rounded-full timer-inner w-100 justify-evenly"></div>
            <div id="timer" class="absolute left-0 bg-gray-100 h-full z-10 top-0" :style="'width: ' + parseInt(this.timerWidth) + '%'"></div>
    </div>
</template>

<script>
    export default {
      mounted() {
        //this.goTime()
        this.timeRemaining = this.$parent.timerSetting
        this.timeTotal = this.$parent.timerSetting
        this.timeStart = setInterval(() => {
          this.goTimer()
        }, 100);
      },
        data () {
           return {
                timeStart:Object,
                gameTimer: null,
                timeRemaining: Number,
                timeTotal: Number,
           }
        },
        computed:{
          timerWidth(){
            return (this.timeRemaining/this.timeTotal)*100
          },
        },
        methods:{
          goTimer(){
            console.log('currentTimer:' + this.timeRemaining );
              this.timeRemaining > 0 ? this.timeRemaining-- : (this.$store.commit('toggleDrop'), clearInterval(this.timeStart))
          }
        }
    }
</script>
<style lang="sass" scoped>
#timer
  transition: all .1s
</style>
