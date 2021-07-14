<template>
    <div class="container">
        <ScreensIntro v-if="isIntro" />
        <ScreensEnd
            v-if="isEnd"
            :win-game="winGame"
            :total-points="totalPoints"
            :total-in-row="totalInRow"
        />
        <ScreensGame v-if="isGame" :json="json" :streak-active="streakActive" />
    </div>
</template>

<script>
import json from '../content/questions.json'

export default {
    mounted() {
        this.$auth.loginWith('laravelSanctum', {
            data: {
                email: 'ken@getrenegade.com',
                password: '9EEr<zrM7cut2',
            },
        })
    },
    data() {
        return {
            json: json.questions,
            streakActive: false,
            totalPoints: 0,
            totalInRow: 90,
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
        handleRestart() {
            this.streakActive = false
            this.totalPoints = 0
            this.totalInRow = 0
            this.isGame = true
            this.isIntro = false
            this.isEnd = false
            this.winGame = false
        },
    },
}
</script>
