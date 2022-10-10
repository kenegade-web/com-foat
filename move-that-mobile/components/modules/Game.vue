<template lang='pug'>
.game-module
    include ../../assets/pug/index
    ModulesQuestion(v-if='modal')
    .game-board
        +board
        +path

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

        // move
        // question
        // answer
        // result
        // move ...
        // category result
        // fact

    }
}
</script>

<style lang='sass' scoped>
.game-module
    @include flex-center-fill
    position: relative
    .game-board
        @include flex-center-fill
        background: transparentize($mtm-primary, 0.96)
        height: 104%
        padding-bottom: 2%
    .game-path, .game-icons, .game-piece
        position: absolute
        width: 100%
        height: 100%
#board, #path
    max-width: 1280px
</style>