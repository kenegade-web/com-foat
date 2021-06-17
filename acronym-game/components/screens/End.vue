<template>
    <div class="end-screen">
        <div class="end-grid grid grid-rows-4 text-white">
            <span v-if="winGame" class="copy">
                <p>{{ winCopy }} : {{ totalPoints }}</p></span
            ><span v-else class="copy">
                <p>{{ lostCopy }}</p></span
            >
            <span class="cta"><button class="btn">next</button></span>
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
            winCopy: 'You Won',
            lostCopy: 'You Lose',
        }
    },
}
</script>

<style lang="scss">
.copy {
    font-size: 1.5rem;
}

.intro-grid {
    justify-content: center;
    align-items: center;
    padding: 5%;
}

.cta .btn {
    margin: 5%;
}
</style>
