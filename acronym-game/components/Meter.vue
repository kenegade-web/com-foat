<template>
    <span class="meter-row col-span-2">
        <div class="meter-border floating-hud" :class="{ ping: streak }">
            <div class="meter grid grid-cols-10 gap-1">
                <span v-for="(step, i) in 10" :key="step * i" />
            </div>
            <transition-group
                name="flip"
                tag="div"
                class="meter grid grid-cols-10 gap-1"
            >
                <span
                    v-for="step in progress"
                    :key="step + random"
                    class="active"
                />
            </transition-group>
        </div>
    </span>
</template>

<script>
export default {
    props: {
        progress: {
            type: Number,
            default: 0,
        },
        streak: Boolean,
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

<style scoped>
.meter-border {
    height: 72px;
    width: 60%;
    margin: 4% 0 0 5%;
    padding: 6px;
    border: 6px solid;
    border-radius: 46px;
    box-shadow: 4px 4px 8px rgb(21 28 83 / 10%);
}

.meter {
    position: absolute;
    height: 48px;
    width: 96%;
    border-radius: 40px;
    overflow: hidden;
}

.meter span {
    background: linear-gradient(180deg, #eeeeee, #ffffff);
}

.meter span.active {
    background: linear-gradient(180deg, #0853b4, #1765cc);
    margin-right: -1px;
}
</style>
