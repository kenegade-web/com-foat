<template lang='pug'>
.game-module
    ModulesQuestion
    .game-board Game Board
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState(['msg']) },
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
        border: 4px solid gray
        border-radius: 18px
        background: rgb(244 244 244 / 65%)

</style>