<template lang='pug'>
.towers-screen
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
export default {}
</script>

<style lang='sass' scoped>
.towers-screen
    display: flex
    flex-flow: row nowrap
    justify-content: space-around
    width: 80%
    min-width: 680px
    margin-bottom: -7%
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
    z-index: 8
#beams-shape
    position: absolute
    height: 100%
    z-index: 8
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
.inside-screen .towers-screen
    svg
        height: 68%
        margin-top: -14%
</style>