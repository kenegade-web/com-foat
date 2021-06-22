<template>
    <div class="end-screen">
        <div class="high-score">
            <span class="text-white text-2xl font-bold uppercase"
                >Current High Score:</span
            >&nbsp;&nbsp;<span class="text-white text-2xl font-medium uppercase"
                >Jane Doe <span class="text-xorange">300</span> Points
                <span class="text-xorange">28</span> in a Row</span
            >
        </div>
        <ScreensForm v-if="isForm" />
        <div
            v-if="winGame && !isForm"
            class="end-grid grid grid-rows-2 text-white"
        >
            <span>
                <h1 class="win-title uppercase">{{ winPoints }}</h1>
                <h1 class="end-title uppercase">{{ winTitle }}</h1>
                <p class="end-copy w-100p pt-16" v-html="winCopy"></p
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
            <span class="end-button"
                ><button class="btn" @click="$parent.handleRestart">
                    Play Again
                </button></span
            >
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
    },
    data() {
        return {
            winPoints: `${this.totalPoints} Points!`,
            winTitle: 'Congratulations!',
            winCopy: `This is no small feat. Some of our terms are pretty dang tough. <br/>Be proud – you just earned yourself 300 miles!`,
            lostTitle: `You're not Acronymble...yet`,
            lostCopy: `Seriously, some of those are pretty hard. Try again.<br/>And if you’re not sure of one, look it up or ask a teammate or supervisor. <br/>We know you’re Acronymble enough to earn these 300 miles!`,
            isForm: false,
        }
    },
}
</script>

<style lang="scss">
.end-grid {
    justify-content: center;
    align-items: center;
}

.end-button .btn {
    width: 95%;
    min-width: 100px;
    max-width: 600px;
    letter-spacing: -0.05rem;
    font-size: 1.8rem;
    padding: 1rem;
    margin: 1rem auto;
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
    color: #ff5900;
    font-weight: 700;
}
</style>
