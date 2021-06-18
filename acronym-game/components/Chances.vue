<template>
    <span class="chances-row col-span-2">
        <transition-group
            name="bounce"
            tag="div"
            class="chances grid grid-cols-3 gap-1 floating"
        >
            <span v-for="chance in chances" :key="chance" class="chance"
                ><img src="@/assets/imgs/svg/heart.svg" alt=""
            /></span>
        </transition-group>
    </span>
</template>

<script>
export default {
    props: {
        chances: {
            type: Number,
            default: 3,
        },
    },
    data() {
        return {}
    },
}
</script>

<style lang="scss" scoped>
@import '../assets/style/scss/colors';
.chances {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    flex-direction: row-reverse;
    height: 100px;
    margin: 1% 5% 0 0;
}

.chance {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 60px;
    height: 60px;
    border: 6px solid white;
    border-radius: 50%;
    // background: #1765cc;
    background: $gradient;
    margin-left: 1rem;
    box-shadow: 4px 4px 8px rgb(21 28 83 / 10%);
    @media (min-width: 768px) {
        width: 4.5rem;
        height: 4.5rem;
    }
}

.chance img {
    width: 34px;
    margin-bottom: -2px;
    @media (min-width: 768px) {
        width: 2.5rem;
        margin-bottom: -4px;
    }
}
</style>
