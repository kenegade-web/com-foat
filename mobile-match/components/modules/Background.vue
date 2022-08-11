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
// @media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
//     .background-module
//         img
//             transform: scale(1.5)
//             &.over:not(.game)
//                 opacity: 0.5
</style>