<template>
    <div class="end-screen">
        <div v-if="newHighScore" class="high-score">
            <span class="text-white text-2xl font-bold uppercase"
                >You've got the new High Score!</span
            >
        </div>
        <div v-else-if="highScore.name" class="high-score">
            <span class="text-white text-2xl font-bold uppercase"
                >Current High Score:</span
            >
            &nbsp;
            <span class="text-white text-2xl font-medium uppercase">
                {{ highScore.name }}
                <span class="text-xorange"> 300 </span> Points
                <span class="text-xorange"> {{ highScore.score }} </span> in a
                Row</span
            >
        </div>

        <ScreensForm v-if="isForm" :new-high-score="newHighScore" />
        <div
            v-if="winGame && !isForm"
            class="end-grid grid grid-rows-2 text-white"
        >
            <span>
                <h1 class="win-title uppercase">{{ winPoints }}</h1>
                <h1 class="end-title uppercase">{{ winTitle }}</h1>
                <p class="end-copy w-100p pt-12" v-html="winCopy"></p
            ></span>
            <span class="end-button grid grid-rows-2 grid-cols-2">
                <button class="btn" @click="() => (isForm = true)">
                    Submit Acronym!
                </button>
                <button class="btn" @click="$parent.handleRestart">
                    Play Again
                </button>
            </span>
        </div>
        <div
            v-if="!winGame && !isForm"
            class="end-grid grid grid-rows-2 text-white"
        >
            <span>
                <h1 class="end-title">{{ lostTitle }}</h1>
                <p class="end-copy" v-html="lostCopy"></p>
            </span>
            <span class="end-button grid grid-rows-2 grid-cols-2">
                <button class="btn" @click="() => (isForm = true)">
                    Submit Acronym!
                </button>
                <button class="btn" @click="$parent.handleRestart">
                    Play Again
                </button>
            </span>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        winGame: {
            type: Boolean,
            default: false,
        },
        totalPoints: {
            type: Number,
            default: 0,
        },
        totalInRow: {
            type: Number,
            default: 0,
        },
    },
    data() {
        return {
            winPoints: `${this.totalPoints} Points!`,
            winTitle: 'Congratulations!',
            winCopy: `<p>YOU GOT <strong>28</strong> IN A ROW!</p><br/>This is no small feat. Some of our terms are pretty dang tough. <br/><strong>Be proud</strong> – you just earned yourself <strong>300 miles!</strong>`,
            lostTitle: `You're not Acronymble...yet`,
            lostCopy: `Seriously, some of those are pretty hard. Try again.<br/>And if you’re not sure of one, look it up or ask a teammate or supervisor. <br/>We know you’re Acronymble enough to earn these 300 miles!`,
            isForm: true,
            newHighScore: false,
            highScore: {},
            loading: false,
        }
    },
    mounted() {
        this.fetchHighScore()
    },
    methods: {
        async fetchHighScore() {
            this.loading = true
            const { data } = await this.$axios.get(
                'https://foatapi.xcentercentral.com/api/highscore'
            )
            this.highScore = await data[0]
            if (this.totalInRow > this.highScore.score) {
                this.newHighScore = true
            }
            this.loading = false
        },
    },
}
</script>

<style lang="scss">
.end-grid {
    height: 50%;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    flex-direction: column;
}

.end-button {
    height: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 5rem auto 3rem auto;
}

.end-button .btn {
    width: 70%;
    min-width: 350px;
    max-width: 450px;
    height: 65px;
    letter-spacing: 0.05rem;
    font-size: 1.5rem;
    line-height: 2rem;
    margin: 0 1.5rem;
    padding: 1rem;
    background: #e64f00;
    border: 0;
}

.win-title {
    font-family: 'XfinityBrownWeb Bold Web', sans-serif;
    font-size: 6.5rem;
    margin-bottom: -2rem;
}

.end-title {
    font-family: 'XfinityBrownWeb Bold Web', sans-serif;
    font-size: 4.5rem;
}

.end-copy {
    font-family: 'XfinityBrownWeb Regular Web', sans-serif;
    font-size: 1.65rem;
    width: 94%;
    margin: 0 3%;
}

.w-100p {
    width: 100% !important;
}

.high-score {
    height: 120px;
    display: flex;
    justify-content: center;
    align-items: center;
}

.text-xorange {
    // color: #ff5900;
    font-weight: 800;
}
</style>
