<template lang="pug">
.timer
  .text-wrap
    p.uppercase.time-title Game Timer
    p.time.flex(:class="[timerGo ? 'active': '']")
      span {{ this.minutes }}
      span :
      span {{ this.seconds }}
      //- span {{ this.milliseconds }}
</template>
<script>
import { mapState } from 'vuex'
export default {
  data() {
    return{
      timeStart: Object,
      pauseTime: 0,
      totalTime: 0,
      quizTimer: Object,
      minutes: '00',
      seconds: '00',
      milliseconds: '00',
      elapsedTime: {},
      payload: {}
    }
  },
    computed: {
      ...mapState(['timerGo', 'timeRestart'])
    },
    watch: {
      timerGo(val) {
        this.payload.timeRaw = this.totalTime
        this.payload.time = this.minutes + ":"+ this.seconds +":"+ this.milliseconds
        val && this.timeRestart ? this.restartTime() :
          val ? this.goTime() : (this.stopTime(), this.$store.commit('setEntryTime', this.payload) )
      }
    },
    methods: {
      goTime() {
        this.timeStart = new Date().getTime();
        this.quizTimer = setInterval(() => {
          this.setTimer()
        }, 1);
      },
      setTimer(){
        let u = new Date().getTime();
        let t = u - this.timeStart;
        let milliseconds = Math.floor( (t/10) % 100 );
        let seconds = Math.floor( (t/1000) % 60 );
        let minutes = Math.floor( (t/1000/60) % 60 );
        this.elapsedTime = {
          'total': t,
          'minutes': minutes,
          'seconds': seconds,
          'milliseconds':milliseconds
        }
        this.updateTime();
        this.pauseTime = t;
      },
      updateTime() {
        this.minutes = this.elapsedTime.minutes < 10 ? '0'+ this.elapsedTime.minutes : this.elapsedTime.minutes
        this.seconds = this.elapsedTime.seconds < 10 ? '0'+ this.elapsedTime.seconds : this.elapsedTime.seconds
        this.milliseconds = this.elapsedTime.milliseconds < 10 ? '0' + this.elapsedTime.milliseconds : this.elapsedTime.milliseconds
        this.totalTime = this.elapsedTime.total
      },
      restartTime () {
        let v = new Date().getTime();
        this.timeStart = v - this.pauseTime ;
        this.quizTimer = setInterval(this.setTimer, 1);
      },
      stopTime() {
        clearInterval(this.quizTimer)
      }
  }
}
</script>
<style lang="sass">
  .timer
    z-index: 1000
    top: 0
    left: 0
  .time-title
    font-size: 1.5rem
    line-height: .5
  .time
    @include x-font-bold
    font-size: 3rem
    color: darken(white, 30%)
    &.active
      color: white
    span
      text-align: center
      // display: inline-block
      &:first-child
        padding-left: 4px
      &:nth-child(3)
        text-align: left
        min-width:  66px

</style>
