<template lang='pug'>
.towers-screen(:class='{ first: showintro }')
    include ../assets/html/svg
    mixin tower
        #beams-glow
            svg
                use(xlink:href='#beams')
        #beams-shape
            svg
                use(xlink:href='#beams')
        #tower-glow
            svg
                use(xlink:href='#tower')
        #tower-shape
            svg
                use(xlink:href='#tower')
    .tower-1
        +tower
    .tower-2
        +tower
    .tower-3
        +tower
    .tower-4
        +tower
    .tower-5
        +tower
</template>

<script>
import { mapState } from 'vuex'
export default {
    computed: { ...mapState(['showIntro']) },
}
</script>

<style lang='sass' scoped>
.towers-screen
    display: flex
    flex-flow: row nowrap
    justify-content: space-around
    width: 100%
    margin-bottom: -8%
    z-index: 5
    div
        width: 20%
        display: flex
        justify-content: center
        align-items: flex-start
    svg
        height: 60%
#beams-glow
    position: absolute
    height: 100%
    filter: url(#glow)
    animation: glowFade 4s infinite
#beams-shape
    position: absolute
    height: 100%
#tower-glow
    position: absolute
    height: 100%
    filter: url(#glow2)
    opacity: 0.35
    svg
        fill: $tt-white
#tower-shape
    position: absolute
    height: 100%
    svg
        fill: $tt-white
.tower-1
    #beams-glow svg, #beams-shape svg
        fill: $x-orange
.tower-2
    #beams-glow svg, #beams-shape svg
        fill: $x-red
.tower-3
    #beams-glow svg, #beams-shape svg
        fill: $x-purple
.tower-4
    #beams-glow svg, #beams-shape svg
        fill: $x-green
.tower-5
    #beams-glow svg, #beams-shape svg
        fill: $x-yellow
.view.inside .towers-screen
    svg
        height: 70%
        margin-top: -20%
        margin-left: 1%
</style>