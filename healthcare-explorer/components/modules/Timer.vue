<template lang="pug">
.timer(:class='{red: lastMinute, blink: lastSecond}')
  span(v-if='timeStopped')
    p.uppercase.time-title Times Up!
  span(v-else)
    p.time
      span {{ this.minutes }}
      span {{ this.seconds }}
      //- span {{ this.milliseconds }}
</template>
<script>
import { mapState } from 'vuex'
export default {
  data() {
    return {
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
    ...mapState(['timerGo', 'timeRestart', 'players', 'round', 'timeStopped', 'lastMinute', 'lastSecond', 'timerReset'])
  },
  watch: {
    timerGo(val) {
      this.payload.timeRaw = this.totalTime
      this.payload.time = this.minutes + ":" + this.seconds + ":" + this.milliseconds
      if (val && this.timeRestart) {
        this.restartTime()
      } else if(val) {
        this.goTime()
      } else {
        this.stopTime()
        this.$store.commit('setEntryTime', this.payload)
      }
    },
    timerReset(val) {
      val ? (this.minutes = '00', this.seconds = '00', this.milliseconds = '00') : null
    }
  },
  methods: {
    goTime() {
      this.timeStart = new Date().getTime();
      this.quizTimer = setInterval(() => {
        this.setTimer()
      }, 1);
    },
    setTimer() {
      let u = new Date().getTime();
      // let t = this.players === 1 ? 180100 - (u - this.timeStart) : 300100 - (u - this.timeStart)
      let t = u - this.timeStart;
      let milliseconds = Math.floor((t / 10) % 100);
      let seconds = Math.floor((t / 1000) % 60);
      let minutes = Math.floor((t / 1000 / 60) % 60);
      this.elapsedTime = {
        'total': t,
        'minutes': minutes,
        'seconds': seconds,
        'milliseconds': milliseconds
      }
      this.updateTime();
      this.pauseTime = t;
      let current = t;

      if (current >= (this.players === 1 ? 240000 : 540000)) {
        this.$store.commit('lastMinute')
      }

      if (current >= (this.players === 1 ? 270000 : 570000)) {
        this.$store.commit('lastSecond')
      }

      if (current >= (this.players === 1 ? 300000 : 600000)) {
        this.stopTime()
        this.$store.commit('stopTimer')
        console.log('times up')
      }

    },
    updateTime() {
      this.minutes = this.elapsedTime.minutes < 10 ? '0' + this.elapsedTime.minutes : this.elapsedTime.minutes
      this.seconds = this.elapsedTime.seconds < 10 ? '0' + this.elapsedTime.seconds : this.elapsedTime.seconds
      this.milliseconds = this.elapsedTime.milliseconds < 10 ? '0' + this.elapsedTime.milliseconds : this.elapsedTime.milliseconds
      this.totalTime = this.elapsedTime.total
    },
    restartTime() {
      let v = new Date().getTime();
      this.timeStart = v - this.pauseTime;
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
    span
      display: flex
      justify-content: center
      width: 18vw
      .time
        padding-top: .4rem
        line-height: 1rem
        span
          display: inline-flex
          position: relative
          width: 4vw
          &:after
            content: ':'
            position: absolute
            top: -0.2vw
            left: 3.65vw
          &:last-child:after
            display: none
    &.red
      span
          color: $x-red
    &.blink
      span
        animation: blink 1s steps(3, start) infinite
</style>
