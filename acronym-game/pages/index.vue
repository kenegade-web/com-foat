<template>
    <div class="container">
        <AudioModule/>
        <ScreensIntro v-if="isIntro" />
        <ScreensEnd v-if="isEnd" />
        <ScreensGame v-if="isGame" :json="json" :streak-active="streakActive" />
    </div>
</template>

<script>
import json from '../content/questions.json'

export default {
  data () {
    return {
      json: json.questions,
      streakActive: false,
      totalPoints: 0,
      totalInRow: 0,
      isGame: false,
      isIntro: true,
      isEnd: false,
      winGame: false
    }
  },
  mounted () {
    // this.$auth.loginWith('laravelSanctum', {
    //   data: {
    //     email: 'ken@getrenegade.com',
    //     password: '9EEr<zrM7cut2'
    //   }
    // })
  this.$axios.get('https://api.futureofawesometour.com/sanctum/csrf-cookie').then(() => {
    this.$axios.post('https://api.futureofawesometour.com/api/login', {
        email: 'ken@getrenegade.com',
        password: '9EEr<zrM7cut2'
    }, {
        headers: {
            'X-XSRF-TOKEN': (() => {
                const name = 'XSRF-TOKEN'
                const cookies = '; ' + document.cookie
                const parts = cookies.split('; ' + name + '=')
                const value = parts.length == 2 ? parts.pop().split(';').shift() : null

                console.log('>>> XSRF-TOKEN', value)

                return value
            })(),
        },
    })
})
  },
  methods: {
    handleIntro () {
      this.isIntro = false
      this.isGame = true
      this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'music'})
      xurealEX.gameEventStart()
    },
    handleEnd (val) {
      xurealEX.gameEventOver(this.totalPoints)
      if (val === 'win') {
        this.winGame = true
      }
      if (val === 'lose') {
        this.winGame = false
      }
      this.isGame = false
      this.isEnd = true
    },
    handleRestart () {
      this.streakActive = false
      this.totalPoints = 0
      this.totalInRow = 0
      this.isGame = true
      this.isIntro = false
      this.isEnd = false
      this.winGame = false
      xurealEX.gameEventStart()
    }
  }
}
</script>
