<template lang='pug'>
.minimap-module
    include ../../assets/pug/index
    .map
        svg.minimap(viewBox='0 0 900 900')
            g.group.glow(:class='`map1`', :style='`fill: ${colors[0]}`')
                path.path3(d=m1p3)
                path.path2(d=m1p2)
                path.path1(d=m1p1)
            g.group(:class='`map1`', :style='`fill: ${colors[0]}`')
                path.path3(d=m1p3)
                path.path2(d=m1p2)
                path.path1(d=m1p1)
            g.group.glow(:class='`map2`', :style='`fill: ${colors[1]}`')
                path.path3(d=m2p3)
                path.path2(d=m2p2)
                path.path1(d=m2p1)
            g.group(:class='`map2`', :style='`fill: ${colors[1]}`')
                path.path3(d=m2p3)
                path.path2(d=m2p2)
                path.path1(d=m2p1)
            g.group.glow(:class='`map3`', :style='`fill: ${colors[2]}`')
                path.path3(d=m3p3)
                path.path2(d=m3p2)
                path.path1(d=m3p1)
            g.group(:class='`map3`', :style='`fill: ${colors[2]}`')
                path.path3(d=m3p3)
                path.path2(d=m3p2)
                path.path1(d=m3p1)
            g.group.glow(:class='`map4`', :style='`fill: ${colors[3]}`')
                path.path3(d=m4p3)
                path.path2(d=m4p2)
                path.path1(d=m4p1)
            g.group(:class='`map4`', :style='`fill: ${colors[3]}`')
                path.path3(d=m4p3)
                path.path2(d=m4p2)
                path.path1(d=m4p1)
            g.group.center.glow
                path.path1(d=m0p0)
            g.group.center
                path.path1(d=m0p0)
</template>

<script>
import { animations } from '@/assets/js'
import { mapState, mapGetters } from 'vuex'
export default {
    mixins: [animations],
    computed: {
        ...mapGetters({}),
        ...mapState(['order', 'currentCategory', 'colors']),
    },
    mounted() {
        this.setMap()
        this.playMap(this.currentCategory)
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
    z-index: 100
    .map
        position: absolute
        width: 100%
        height: 100%
        opacity: 0
        .group
            fill: $st-light
</style>