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
    width: 100%
    &.game
        align-items: flex-end
        align-self: flex-start
        height: 100%
</style>