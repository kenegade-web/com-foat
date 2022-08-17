<template lang='pug'>
.background-module
    img.over(src='img/bg-over.png')
    img.over.game(v-if='view === "game"' src='img/bg-game-over.png')
    img(v-if='view !== "game"' src='img/bg-intro.png')
    img.game(v-else src='img/bg-game.png')
        
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState(['view']) }
}
</script>

<style lang='sass' scoped>
.background-module
    @include full-center
    background-color: $mm-white
    z-index: 0
    img
        position: absolute
        width: 100%
        height: auto
        z-index: 0
        &.over
            z-index: 1
        &.game
            max-width: 1280px
            
@media only screen and (max-height: 650px) and (min-width: 1200px)
    .background-module
        img.over.game
                transform: scale(0.8) translateY(-4%)
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .background-module
        img
            transform: translateX(-2.5%) translateY(-2.5%)
            &.over.game
                transform: initial
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .background-module
        img
            &:not(.over)
                transform: scale(1.75) translateY(40%)
    .game
        .background-module
            img
                &:not(.over)
                    transform: scale(1.75) translateY(10%)
                &.over.game
                    transform: scale(1.85) translateY(-2.5%)
</style>