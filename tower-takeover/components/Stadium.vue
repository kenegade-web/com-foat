<template lang='pug'>
.stadium-screen
    #stadium
        svg
            use(xlink:href='#stadium')
    #stadium.lights
        svg
            use(xlink:href='#stadium-lights')
    #stadium.glow
        svg
            use(xlink:href='#stadium-lights')
    .title
        img(src='~/assets/img/title-top.png')
    .suv
        img(src='~/assets/img/suv.png')
    .car
        img(src='~/assets/img/car.png')
    .light.left
        img(src='~/assets/img/lights2.png')
    .light.right
        img(src='~/assets/img/lights2.png')
    .light.center
        img(src='~/assets/img/lights2.png')
</template>

<script>
export default {}
</script>

<style lang='sass' scoped>
.stadium-screen
    position: absolute
    width: 100%
    height: 100%
    bottom: 0
    z-index: 5
    #stadium
        position: absolute
        width: 100%
        height: 100%
        bottom: -10%
        z-index: 5
        svg
            fill: $tt-white
            width: 100%
            height: 100%
        &.glow
            filter: url(#glow2)
        &.flashes
            fill: red !important
    .suv
        position: absolute
        width: 300px
        top: 44%
        left: 14%
    .car
        position: absolute
        width: 300px
        top: 45%
        right: 14%
    .light
        position: absolute
        width: 2000px
        height: 2000px
        transform: rotate(45deg)
        &.left
            top: -1100px
            left: -1100px
            opacity: 0.4
        &.right
            top: -1100px
            right: -1100px
            opacity: 0.4
        &.center
            top: -1400px
            left: -55px
            opacity: 0.25
</style>