<template>
    <span class="meter-row col-span-2">
        <div class="meter-border" :class="{ ping: streakActive }">
            <div class="meter grid grid-cols-10 gap-1">
                <span v-for="(step, i) in 10" :key="step * i" />
            </div>

            <transition-group
                name="flip"
                tag="div"
                class="meter grid grid-cols-10 gap-1"
            >
                <span
                    v-for="step in streakProgress"
                    :key="step + random"
                    class="active"
                />
            </transition-group>
            <div v-show="streakActive" class="meter streak-text">
                <div class="text">you're on a streak!</div>
            </div>
            <div class="inarow">
                <span v-if="$parent.$parent.totalPoints > 0"
                    ><span class="num">{{ $parent.$parent.totalPoints }}</span>
                    points
                </span>
                <span v-if="streakProgress > 1 || streakActive"
                    >&middot;&nbsp;<span class="num">{{ $parent.inRow }}</span>
                    in a row</span
                >
            </div>
        </div>
    </span>
</template>

<script>
export default {
    props: {
        streakProgress: {
            type: Number,
            default: 0,
        },
        streakActive: {
            type: Boolean,
            default: false,
        },
    },
    data() {
        return {}
    },
    computed: {
        random() {
            return Math.random()
        },
    },
}
</script>

<style lang="scss" scoped>
@import '../assets/style/scss/colors';
.meter-border {
    position: relative;
    height: 70px;
    width: 100%;
    margin: 4% 0 0 5%;
    padding: 6px;
    border: 6px solid;
    border-radius: 46px;
    box-shadow: 4px 4px 8px rgb(21 28 83 / 10%);
    @media (min-width: 640px) {
        width: 90%;
    }
    @media (min-width: 768px) {
        width: 80%;
        height: 72px;
    }
    @media (min-width: 1024px) {
        width: 60%;
    }
}

.meter {
    position: absolute;
    height: 46px;
    width: 95%;
    border-radius: 40px;
    overflow: hidden;
    @media (min-width: 768px) {
        height: 48px;
        width: 96%;
    }
    @media (min-width: 1024px) {
        height: 48px;
        width: 96%;
    }
}

.meter span {
    background: linear-gradient(180deg, #eeeeee, #ffffff);
}

.meter span.active {
    // background: linear-gradient(180deg, #0853b4, #1765cc);
    background: $gradient;
    margin-right: -1px;
}

.streak-text {
    font-size: 1.25rem;
    color: white;
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: center;
    text-transform: uppercase;
    font-weight: 900;
    border-radius: 24px;
    text-shadow: 2px 0px 6px rgb(21 28 83 / 0.15);
    @media (min-width: 1024px) {
        font-size: 1.5rem;
    }
}
.text {
    z-index: 20;
}

.inarow {
    position: absolute;
    font-size: 1.25rem;
    bottom: -3rem;
    text-transform: uppercase;
    font-family: 'XfinityBrownWeb Regular Web';
    left: -0.85rem;
    text-align: center;
    width: 110%;
    .num {
        font-family: 'XfinityBrownWeb Bold Web';
        font-weight: 900;
    }
    @media (min-width: 768px) {
        font-size: 1.5rem;
    }
}

.ping .meter span:not(.active) {
    opacity: 0.35;
}
</style>
