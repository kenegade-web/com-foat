<template lang='pug'>
.game-module
    include ../../assets/pug/index
    ModulesQuestion(v-if='modal')
    .game-board
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState(['view', 'modal', 'correct']) },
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
        width: 78%
        height: 78%
        background: $cb9-white
//

// @media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
//     .game-module
        
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .game-module
        .game-board
            @include flex-center-fill
            width: 92%
            height: 80%
            background: $cb9-white

</style>
