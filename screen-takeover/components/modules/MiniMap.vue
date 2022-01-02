<template lang='pug'>
.minimap-module
    include ../../assets/pug/index
    +map
</template>

<script>
import { animations } from '@/assets/js'
import { mapState, mapGetters } from 'vuex'
export default {
    mixins: [animations],
    computed: { ...mapGetters({ colors: 'colorOrder' }), ...mapState([]) },
    mounted() {
        this.setMap(this.colors)
        this.fadeInMap()
        this.playMap()
    },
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
            fill: $st-light
        .glow
            filter: url(#blur2)
</style>