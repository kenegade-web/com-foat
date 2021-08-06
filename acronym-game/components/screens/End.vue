<template>
    <div class="end-container">
        <div class="end-screen">
            <div v-if="isForm && !isResponse" class="close" @click="handleForm">
                &#10005;
            </div>
            <div
                v-if="newHighScore && !loading && !isResponse"
                class="high-score"
            >
                <span class="text-white text-3xl font-bold uppercase w-full">
                    You've got the Longest Streak!
                </span>
                <span
                    class="
                        text-white text-2xl
                        font-medium
                        uppercase
                        w-full
                        py-1
                    "
                >
                    <span class="text-xorange"> {{ $parent.totalInRow }} </span>
                    in a Row
                </span>
                <span v-if="!isForm" class="score-button">
                    <button class="btn score" @click="handleForm('score')">
                        Enter High Score
                    </button>
                </span>
            </div>
            <div
                v-if="!newHighScore && !loading && !isResponse && !isForm"
                class="high-score"
            >
                <span
                    class="text-white text-3xl font-bold uppercase block w-full"
                >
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
                    <span v-if="$parent.totalInRow" class="stats">
                        <p>
                            YOU GOT
                            <strong>{{ $parent.totalInRow }} IN A ROW!</strong>
                            & EARNED
                            <strong>{{ $parent.totalPoints }} MILES!</strong>
                        </p>
                    </span>
                    <span v-else class="stats">
                        <p>
                            YOU EARNED
                            <strong>{{ $parent.totalPoints }} MILES!</strong>
                        </p>
                    </span>
                    <p class="end-copy w-100p pt-6" v-html="winCopy"></p>
                    <span class="end-button">
                        <button class="btn" @click="$parent.handleRestart">
                            Play Again
                        </button>
                    </span>
                    <p class="text-2xl py-6 mt-6 mx-auto -mb-6">
                        Have a Comcast or cable-related acronym that would be a
                        great addition to our list?
                        <br /><span class="font-bold"
                            >Click the button below to submit new
                            acronyms.</span
                        >
                    </p>
                </span>
                <span class="end-button">
                    <button
                        class="btn acronym-button"
                        @click="handleForm('acronym')"
                    >
                        Submit Acronym
                    </button>
                </span>
            </div>
            <div
                v-if="!isForm && !$parent.winGame"
                class="end-grid grid grid-rows-2 text-white"
            >
                <span>
                    <h1 class="end-title">{{ lostTitle }}</h1>
                    <span v-if="$parent.totalInRow" class="stats">
                        <p>
                            YOU GOT
                            <strong>{{ $parent.totalInRow }} IN A ROW!</strong>
                            & EARNED
                            <strong>{{ $parent.totalPoints }} MILES!</strong>
                        </p>
                    </span>
                    <span v-else class="stats">
                        <p>
                            YOU EARNED
                            <strong>{{ $parent.totalPoints }} MILES!</strong>
                        </p>
                    </span>
                    <p class="end-copy" v-html="lostCopy"></p>
                    <span class="end-button">
                        <button class="btn" @click="$parent.handleRestart">
                            Play Again
                        </button>
                    </span>
                    <p class="text-2xl p-6 mt-6 mx-auto -mb-6">
                        Have a Comcast or cable-related acronym that would be a
                        great addition to our list?
                        <br /><span class="font-bold"
                            >Click the button below to submit new
                            acronyms.</span
                        >
                    </p>
                </span>
                <span class="end-button">
                    <button
                        class="btn acronym-button"
                        @click="handleForm('acronym')"
                    >
                        Submit Acronym
                    </button>
                </span>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            winPoints: `${this.$parent.totalPoints} Points!`,
            winTitle: 'Congratulations!',
            winCopy: `This is no small feat. Some of our terms are pretty dang tough. <br/><strong>Be proud</strong> – you just earned yourself <strong>300 miles!</strong>`,
            lostTitle: `You're not Acronymble...yet`,
            lostCopy: `Seriously, some of those are pretty hard. Try again.<br/>And if you’re not sure of one, look it up or ask a teammate or supervisor. <br/>We know you’re Acronymble enough to earn these <strong>300 miles!</strong>`,
            isForm: false,
            newHighScore: false,
            loading: false,
            isResponse: false,
            highScore: {},
            // highScore: {
            //     firstName: 'Jesse',
            //     lastName: 'Wells',
            //     division: 'digital',
            //     score: '2',
            // },
        }
    },
    computed: {
        firstLast() {
            return `${this.highScore.firstName} ${
                this.highScore.lastName
                    ? this.highScore.lastName.slice(0, 1)
                    : ' '
            }`
        },
    },
    mounted() {
        this.loading = true
        this.fetchHighScore()
    },
    methods: {
        async fetchHighScore() {
            const { data } = await this.$axios.get(
                'https://foatapi.xcentercentral.com/api/highscore', {params:{withCredentials:true}}
            )
            this.highScore = await data[0]

            // new high score
            if (this.$parent.totalInRow > this.highScore.score) {
                this.newHighScore = true
            }

            this.loading = false
        },
        handleForm(val) {
            if (val === 'acronym') {
                this.newHighScore = false
            }
            if (val === 'score') {
                this.newHighScore = true
            }
            this.isForm = !this.isForm
            this.isResponse = false
        },
    },
}
</script>

<style lang="scss">
.end-container {
    margin: 0 auto;
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 0 4rem;
    background: rgb(61 52 160 / 35%);
}
.end-screen {
    padding: 1rem 0 3rem 0;
}
.end-grid {
    height: 50%;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    flex-direction: column;
    align-self: center;
}

.end-button {
    height: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 3rem auto 2rem auto;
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
    border: 1px solid;
    border-radius: 0;
    font-weight: 400;
}

.win-title {
    font-family: 'XfinityBrownWeb Bold Web', sans-serif;
    font-size: 6.5rem;
    line-height: 6.5rem;
    margin: 4rem 0;
    margin-bottom: -4rem;
}

.end-title {
    font-family: 'XfinityBrownWeb Bold Web', sans-serif;
    font-size: 4.5rem;
    line-height: 4.5rem;
    margin: 4rem 0 1rem 0;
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
    margin-bottom: -50px;
    color: #fff;
    font-size: 1.5rem;
    cursor: pointer;
    width: 25px;
}

.stats {
    font-size: 1.5rem;
    p {
        padding: 1rem;
        margin: 1rem 0;
        border: solid 2px #fff;
        letter-spacing: 0.05rem;
        background: rgb(61 52 160 / 35%);
    }
}

.acronym-button.btn {
    background: transparent;
    border: 2px solid white;
    margin-top: -1rem;
    font-weight: 600;
}
</style>
