<template>
    <div class="end-screen">
        <div v-if="isForm" class="close" @click="handleForm">&#10005;</div>
        <div v-if="newHighScore" class="high-score">
            <span class="text-white text-3xl font-bold uppercase w-full">
                You've got the Longest Streak!
            </span>
            <span class="text-white text-2xl font-medium uppercase w-full py-1">
                <span class="text-xorange"> {{ $parent.totalInRow }} </span> in
                a Row
            </span>
            <span v-if="!isForm" class="score-button">
                <button class="btn score" @click="handleForm('score')">
                    Enter High Score
                </button>
            </span>
        </div>
        <div v-if="!newHighScore" class="high-score">
            <span class="text-white text-3xl font-bold uppercase block w-full">
                Longest Streak
            </span>
            <span class="text-white text-2xl font-medium uppercase">
                <span> {{ firstLast }} </span> &middot;
                {{ highScore.division }} &middot;
                <span class="font-bold"> {{ highScore.score }} </span>
                <span>in a Row</span>
            </span>
        </div>
        <ScreensForm v-if="isForm" />
        <div
            v-if="!isForm && $parent.winGame"
            class="end-grid grid grid-rows-2 text-white"
        >
            <span>
                <h1 class="win-title uppercase">{{ winPoints }}</h1>
                <h1 class="end-title uppercase">{{ winTitle }}</h1>
                <p class="end-copy w-100p pt-12" v-html="winCopy"></p>
                <p class="text-2xl py-6 mt-6 mx-auto -mb-6">
                    Have an Comcast or cable-related acronym that would be a
                    great addition to our list?
                    <br /><span class="font-bold"
                        >Click the button below to submit new acronyms.</span
                    >
                </p>
            </span>
            <span class="end-button grid grid-rows-2 grid-cols-2">
                <button class="btn col-span-2" @click="handleForm('acronym')">
                    Submit Acronym
                </button>
                <button class="btn" @click="$parent.handleRestart">
                    Play Again
                </button>
            </span>
            <a
                href="#"
                class="text-md ml-auto text-right"
                @click="handleForm('score')"
                >⌘</a
            >
        </div>
        <div
            v-if="!isForm && !$parent.winGame"
            class="end-grid grid grid-rows-2 text-white"
        >
            <span>
                <h1 class="end-title">{{ lostTitle }}</h1>
                <p class="end-copy" v-html="lostCopy"></p>
                <p class="text-2xl py-6 mt-6 mx-auto -mb-6">
                    Have an Comcast or cable-related acronym that would be a
                    great addition to our list?
                    <br /><span class="font-bold"
                        >Click the button below to submit new acronyms.</span
                    >
                </p>
            </span>
            <span class="end-button grid grid-rows-2 grid-cols-2">
                <button class="btn" @click="handleForm('acronym')">
                    Submit Acronym
                </button>
                <button class="btn" @click="$parent.handleRestart">
                    Play Again
                </button>
            </span>
            <a
                href="#"
                class="text-md ml-auto text-right"
                @click="handleForm('score')"
                >⌘</a
            >
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            winPoints: `${this.$parent.totalPoints} Points!`,
            winTitle: 'Congratulations!',
            winCopy: `<p>YOU GOT <strong>28</strong> IN A ROW!</p><br/>This is no small feat. Some of our terms are pretty dang tough. <br/><strong>Be proud</strong> – you just earned yourself <strong>300 miles!</strong>`,
            lostTitle: `You're not Acronymble...yet`,
            lostCopy: `Seriously, some of those are pretty hard. Try again.<br/>And if you’re not sure of one, look it up or ask a teammate or supervisor. <br/>We know you’re Acronymble enough to earn these <strong>300 miles!</strong>`,
            isForm: false,
            newHighScore: false,
            highScore: {},
        }
    },
    computed: {
        firstLast() {
            return `${this.highScore.firstName} ${this.highScore.lastName.slice(
                0,
                1
            )}`
        },
    },
    mounted() {
        this.fetchHighScore()
    },
    methods: {
        async fetchHighScore() {
            const { data } = await this.$axios.get(
                'https://foatapi.xcentercentral.com/api/highscore'
            )
            this.highScore = await data[0]

            // new high score
            if (this.$parent.totalInRow > this.highScore.score) {
                this.newHighScore = true
            }
        },
        handleForm(val) {
            if (val === 'acronym') {
                this.newHighScore = false
            }
            if (val === 'score') {
                this.newHighScore = true
            }
            this.isForm = !this.isForm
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
    color: #fff;
    background: #e64f00;
    border: 0;
}

.score-button .btn {
    width: 200px;
    height: 45px;
    letter-spacing: 0.05rem;
    font-size: 1rem;
    line-height: 1.5rem;
    margin-top: 1rem;
    padding: 0.5rem;
    color: #fff;
    background: transparent;
    border: 2px solid;
}

.win-title {
    font-family: 'XfinityBrownWeb Bold Web', sans-serif;
    font-size: 6.5rem;
    line-height: 6.5rem;
    margin: 4rem 0;
    margin-bottom: -2rem;
}

.end-title {
    font-family: 'XfinityBrownWeb Bold Web', sans-serif;
    font-size: 4.5rem;
    line-height: 4.5rem;
    margin: 4rem 0;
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
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
}

.text-xorange {
    // color: #ff5900;
    font-weight: 800;
}

.end-screen .close {
    margin-left: 100%;
    color: #fff;
    font-size: 1.5rem;
    cursor: pointer;
    width: 25px;
}
</style>
