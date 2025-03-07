<template lang="pug">
include ../../assets/pug/index
include ../../assets/pug/golf
.game-module
    ModulesWindMeter
    //- .dev power: {{golfPower}} direction: {{golfDirection}} wind: {{`${golfWind[0]}${golfWind[1]}` }} swings: {{golfSwings}} blocked: {{golfBlock}}
    .target-area(v-if='animate !== "reset"')
        +courseGolf
</template>

<script>
import { mapState } from 'vuex'
import { golfGame } from '../../assets/gsap/golf'
export default {
    mixins: [golfGame],
    mounted() {
        this.$store.commit('setAnimate', 'bgIn')
        this.setGolf() // start golf
        this.$store.dispatch('audio/handleAudio', { mode: 'play', audioId: 'golf_ambient' })
    },
    watch: {
        shotStatus(val) { },
    },
    computed: {
        ...mapState(['animate', 'question', 'score', 'answer', 'summary', 'roundScore', 'golfPower', 'golfDirection', 'golfWind', 'golfSwings', 'golfBlock']),
        title() { },
        scoreUpdate() { },
    },
    methods: {
        handleView(val) {
            this.$store.commit('handleView')
        },
    },
}
</script>

<style lang="sass" scoped>
.game-module
    position: absolute
    width: 100%
    height: 100%
    z-index: 10
    .target-area
        height: 100%
</style>
