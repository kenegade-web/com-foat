<template>
    <div class="container">
        <!-- <Streak :streak="streak" :streak-text="streakText" /> -->
        <ScreensGame v-show="!isIntro" :json="json" :streak="streak" />
        <ScreensIntro v-show="isIntro" />
    </div>
</template>

<script>
import json from '../content/questions.json'

export default {
    data() {
        return {
            json: json.questions,
            streak: false,
            streakText: 'your on a streak! ... points are doubled! ... ',
            isIntro: true,
        }
    },
    methods: {
        handleScreen() {
            this.isIntro = false
        },
    },
}
</script>
