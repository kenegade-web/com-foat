<template>
    <span class="current-word col-span-4">
        <span
            v-for="(letter, i) in json[acronym].word.split('')"
            :key="letter + i"
            :class="{ flipInY: acronym }"
            class="letter vivify duration-800"
            >{{ letter }}</span
        >
    </span>
</template>

<script>
export default {
    props: {
        acronym: {
            type: String,
            default: 'A001',
        },
        json: {
            type: Object,
            default() {
                return {}
            },
        },
    },
}
</script>

<style lang="scss">
.current-word {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 345px;
    font-family: 'XfinityBrownWeb Bold Web', sans-serif;
    text-shadow: 4px 4px 8px rgb(21 28 83 / 20%);
    overflow: hidden;
    font-size: 10rem;
    @media (min-width: 764px) {
        font-size: 11rem;
    }
    @media (min-width: 1024px) {
        font-size: 13rem;
    }
    @media (min-width: 1200px) {
        font-size: 15rem;
    }
}

.current-word .letter {
    font-family: 'XfinityBrownWeb Bold Web', sans-serif;
    margin: 0 7.5px 30px 7.5px;
}
</style>
