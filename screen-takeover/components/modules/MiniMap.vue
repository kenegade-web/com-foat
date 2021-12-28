<template lang='pug'>
.minimap-module
    include ../../assets/pug/index
    +map
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState([]) },
}
</script>

<style lang='sass' scoped>
.minimap-module
    width: 150px
    height: 150px
    position: absolute
    top: 2vw
    right: 2vw
    .map
        position: absolute
        width: 100%
        height: 100%
        svg path
            fill: white
        .glow
            filter: url(#blur2)
</style>