<template lang='pug'>
.game-module
    include ../../assets/pug/index
    ModulesQuestion(v-if='modal')
    .game-board
        +board
        +path
        +grad

</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState(['view', 'modal']) },
    methods: {
        handleAudio(mode, id) {
            this.$store.dispatch('audio/handleAudio', {
                mode: mode,
                audioId: id,
            })
        }
    }
}
</script>

<style lang='sass' scoped>
.game-module
    @include flex-center-fill
    position: relative
    .game-board
        @include flex-center-fill
        // background: transparentize($mtm-primary, 0.96)
        // height: 104%
        // padding-bottom: 2%
    .game-path, .game-icons, .game-piece
        position: absolute
        width: 100%
        height: 100%
#board, #path, #grad
    max-width: 1280px
#grad
    width: 98%
    height: 98%
    z-index: -1
//

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .game-module
            margin-bottom: -5%

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .game-module
        margin: 2%
        .game-board
            padding-bottom: 0
    #board, #path
        width: 120%
        margin-left: 2%

</style>
