<template>
    <div class="container">
        <ScreensIntro v-show="isIntro" />
        <ScreensEnd
            v-show="isEnd"
            :win-game="winGame"
            :total-points="totalPoints"
        />
        <ScreensGame
            v-show="isGame"
            :json="json"
            :streak-active="streakActive"
        />
    </div>
</template>

<script>
import json from '../content/questions.json'

export default {
    data() {
        return {
            json: json.questions,
            streakActive: false,
            totalPoints: 0,
            isGame: false,
            isIntro: true,
            isEnd: false,
            winGame: false,
        }
    },
    methods: {
        handleIntro() {
            this.isIntro = false
            this.isGame = true
        },
        handleEnd(val) {
            if (val === 'win') {
                this.winGame = true
            }
            if (val === 'lose') {
                this.winGame = false
            }
            this.isGame = false
            this.isEnd = true
        },
    },
}
</script>
