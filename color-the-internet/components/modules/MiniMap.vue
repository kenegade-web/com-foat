<template lang='pug'>
.minimap-module(:class='view')
    include ../../assets/pug/index
    .map
        svg.minimap(viewBox='0 0 900 900')
            g.group.glow.map1
                path.path3(
                    d=m1p3,
                    :style='[mapStatus[0][1].includes(3) && { fill: "#ffffff" }, mapStatus[1][1].includes(3) && { fill: "#ffc21c" }]',
                    :class='currentClass("13")'
                )
                path.path2(
                    d=m1p2,
                    :style='[mapStatus[0][1].includes(2) && { fill: "#ffffff" }, mapStatus[1][1].includes(2) && { fill: "#ffc21c" }]',
                    :class='currentClass("12")'
                )
                path.path1(
                    d=m1p1,
                    :style='[mapStatus[0][1].includes(1) && { fill: "#ffffff" }, mapStatus[1][1].includes(1) && { fill: "#ffc21c" }]',
                    :class='currentClass("11")'
                )
            g.group.map1
                path.path3(
                    d=m1p3,
                    :style='[mapStatus[0][1].includes(3) && { fill: "#ffffff" }, mapStatus[1][1].includes(3) && { fill: "#ffc21c" }]',
                    :class='currentClass("13")'
                )
                path.path2(
                    d=m1p2,
                    :style='[mapStatus[0][1].includes(2) && { fill: "#ffffff" }, mapStatus[1][1].includes(2) && { fill: "#ffc21c" }]',
                    :class='currentClass("12")'
                )
                path.path1(
                    d=m1p1,
                    :style='[mapStatus[0][1].includes(1) && { fill: "#ffffff" }, mapStatus[1][1].includes(1) && { fill: "#ffc21c" }]',
                    :class='currentClass("11")'
                )
            g.group.glow.map2
                path.path3(
                    d=m2p3,
                    :style='[mapStatus[0][2].includes(3) && { fill: "#FFFFFF" }, mapStatus[1][2].includes(3) && { fill: "#ff600a" }]',
                    :class='currentClass("23")'
                )
                path.path2(
                    d=m2p2,
                    :style='[mapStatus[0][2].includes(2) && { fill: "#FFFFFF" }, mapStatus[1][2].includes(2) && { fill: "#ff600a" }]',
                    :class='currentClass("22")'
                )
                path.path1(
                    d=m2p1,
                    :style='[mapStatus[0][2].includes(1) && { fill: "#FFFFFF" }, mapStatus[1][2].includes(1) && { fill: "#ff600a" }]',
                    :class='currentClass("21")'
                )
            g.group.map2
                path.path3(
                    d=m2p3,
                    :style='[mapStatus[0][2].includes(3) && { fill: "#FFFFFF" }, mapStatus[1][2].includes(3) && { fill: "#ff600a" }]',
                    :class='currentClass("23")'
                )
                path.path2(
                    d=m2p2,
                    :style='[mapStatus[0][2].includes(2) && { fill: "#FFFFFF" }, mapStatus[1][2].includes(2) && { fill: "#ff600a" }]',
                    :class='currentClass("22")'
                )
                path.path1(
                    d=m2p1,
                    :style='[mapStatus[0][2].includes(1) && { fill: "#FFFFFF" }, mapStatus[1][2].includes(1) && { fill: "#ff600a" }]',
                    :class='currentClass("21")'
                )
            g.group.glow.map3
                path.path3(
                    d=m3p3,
                    :style='[mapStatus[0][3].includes(3) && { fill: "#FFFFFF" }, mapStatus[1][3].includes(3) && { fill: "#e6004d" }]',
                    :class='currentClass("33")'
                )
                path.path2(
                    d=m3p2,
                    :style='[mapStatus[0][3].includes(2) && { fill: "#FFFFFF" }, mapStatus[1][3].includes(2) && { fill: "#e6004d" }]',
                    :class='currentClass("32")'
                )
                path.path1(
                    d=m3p1,
                    :style='[mapStatus[0][3].includes(1) && { fill: "#FFFFFF" }, mapStatus[1][3].includes(1) && { fill: "#e6004d" }]',
                    :class='currentClass("31")'
                )
            g.group.map3
                path.path3(
                    d=m3p3,
                    :style='[mapStatus[0][3].includes(3) && { fill: "#FFFFFF" }, mapStatus[1][3].includes(3) && { fill: "#e6004d" }]',
                    :class='currentClass("33")'
                )
                path.path2(
                    d=m3p2,
                    :style='[mapStatus[0][3].includes(2) && { fill: "#FFFFFF" }, mapStatus[1][3].includes(2) && { fill: "#e6004d" }]',
                    :class='currentClass("32")'
                )
                path.path1(
                    d=m3p1,
                    :style='[mapStatus[0][3].includes(1) && { fill: "#FFFFFF" }, mapStatus[1][3].includes(1) && { fill: "#e6004d" }]',
                    :class='currentClass("31")'
                )
            g.group.glow.map4
                path.path3(
                    d=m4p3,
                    :style='[mapStatus[0][4].includes(3) && { fill: "#FFFFFF" }, mapStatus[1][4].includes(3) && { fill: "#683eff" }]',
                    :class='currentClass("43")'
                )
                path.path2(
                    d=m4p2,
                    :style='[mapStatus[0][4].includes(2) && { fill: "#FFFFFF" }, mapStatus[1][4].includes(2) && { fill: "#683eff" }]',
                    :class='currentClass("42")'
                )
                path.path1(
                    d=m4p1,
                    :style='[mapStatus[0][4].includes(1) && { fill: "#FFFFFF" }, mapStatus[1][4].includes(1) && { fill: "#683eff" }]',
                    :class='currentClass("41")'
                )
            g.group.map4
                path.path3(
                    d=m4p3,
                    :style='[mapStatus[0][4].includes(3) && { fill: "#FFFFFF" }, mapStatus[1][4].includes(3) && { fill: "#683eff" }]',
                    :class='currentClass("43")'
                )
                path.path2(
                    d=m4p2,
                    :style='[mapStatus[0][4].includes(2) && { fill: "#FFFFFF" }, mapStatus[1][4].includes(2) && { fill: "#683eff" }]',
                    :class='currentClass("42")'
                )
                path.path1(
                    d=m4p1,
                    :style='[mapStatus[0][4].includes(1) && { fill: "#FFFFFF" }, mapStatus[1][4].includes(1) && { fill: "#683eff" }]',
                    :class='currentClass("41")'
                )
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
        ...mapState([
            'view',
            'order',
            'currentCategory',
            'currentLevel',
            'colors',
            'mapStatus',
        ]),
    },
    mounted() {
        this.setMap()
        this.fadeInMap()
    },
    methods: {
        currentClass(val) {
            return {
                current:
                    this.currentCategory[this.currentCategory.length - 1] +
                    this.currentLevel ===
                    val,
                empty:
                    this.currentCategory[this.currentCategory.length - 1] +
                    this.currentLevel ===
                    val,
            }
        },
    },
}
</script>

<style lang='sass' scoped>
.minimap-module
    width: 100%
    max-width: 130px
    height: 130px
    position: absolute
    top: 1rem
    right: 1rem
    z-index: 200
    .map
        position: absolute
        width: 100%
        height: auto
        opacity: 1
        .group
            fill: white
            // &.map1
            //     fill: $x-yellow
            // &.map2
            //     fill: $x-green
            // &.map3
            //     fill: $x-orange
            // &.map4
            //     fill: $x-blue
            &.map1
                .current
                    fill: $x-yellow
            &.map2
                .current
                    fill: $x-orange
            &.map3
                .current
                    fill: $x-red
            &.map4
                .current
                    fill: $x-purple
            &.center
                path
                    opacity: 1 !important
                    fill: white !important
    &.end .map
        width: 112% !important
        .group path
            opacity: 1 !important
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .minimap-module
        max-width: 110px
        height: 110px
        top: 0.25rem
        right: 0.25rem  
</style>
