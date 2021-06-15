<template>
    <div class="game-bg">
        <div class="game-bg-video">
            <video playsinline="" autoplay="" loop="" muted="" nocontrols="">
                <source src="~/assets/imgs/bg-game.mp4" type="video/mp4" />
            </video>
        </div>
        <div class="game-bg-tile"></div>
        <div class="game-bg-plane floating-plane">
            <transition name="fade">
                <span
                    v-if="json[acronym].category"
                    :key="json[acronym].category"
                    class="category"
                >
                    <span>category: {{ json[acronym].category }}</span>
                </span>
            </transition>
        </div>
    </div>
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
.category {
    position: absolute;
    width: 100%;
    top: -50px;
    left: -1%;
    color: #fff;
    font-size: 1.35rem;
    font-weight: 500;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    transform: rotate(-3deg);
}

.game-bg-plane {
    position: absolute;
    width: 150%;
    height: 400px;
    right: -25%;
    bottom: -100px;
    left: -25%;
    background-color: rgb(255 255 255 / 98%);
    transform: rotate(3deg);
    box-shadow: -4px -4px 20px rgb(21 28 83 / 20%);
}

.game-bg-tile {
    position: absolute;
    height: 60%;
    width: 100%;
    top: 0px;
    right: 0px;
    bottom: 0px;
    left: 0px;
    background: url('@/assets/imgs/bg-tile.png') repeat 0 0;
    background-size: 100px;
    animation: bg-scrolling-fade 12s infinite;
    animation-timing-function: linear;
    transform: rotate(6deg);
    opacity: 0.15;
    // &:nth-child(2) {
    //     background: url('@/assets/imgs/bg-tile-1.png') repeat 0 0;
    //     background-size: 100px;
    //     animation: alt 10s infinite;
    // }
}

.game-bg-video {
    position: absolute;
    left: 0;
    top: 0;
    width: 100vw;
    height: 100vh;
}

.game-bg-video video {
    max-width: 220%;
    @media (min-width: 640px) {
        max-width: 150%;
    }
}
</style>
