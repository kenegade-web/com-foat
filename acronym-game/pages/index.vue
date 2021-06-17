<template>
    <div class="container">
        <ScreensGame
            v-show="isGame"
            :json="json"
            :streak-active="streakActive"
        />
        <ScreensIntro v-show="isIntro" />
        <ScreensEnd
            v-show="isEnd"
            :win-game="winGame"
            :total-points="totalPoints"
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
            totalPoints: 280,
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
            this.isGame = false
            this.isEnd = true
        },
    },
}
</script>
