<template lang='pug'>
.stage-module(:class='view')
    ModulesModal(v-if='view !== "game"')
    ModulesGame(v-else)
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState(['view']) }
}
</script>

<style lang='sass' scoped>
.stage-module
    @include flex-center
    &.game
        align-items: flex-end
        align-self: flex-start
        width: 100%
        height: 100%
</style>