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
    left: 0
    z-index: 5
    #stadium
        position: absolute
        width: 100%
        height: 100%
        bottom: -10%
        z-index: 5
        @media (max-width: 745px)
            bottom: 0
        svg
            fill: #b4eaff
            width: 100%
            height: 100%
        &.glow
            filter: url(#glow2)
        &.flashes
            fill: red !important
    .title img
        width: 100%
        object-fit: cover
        max-height: 380px
    .suv
        position: absolute
        width: 300px
        top: 42%
        left: 14%
    .car
        position: absolute
        width: 300px
        top: 43%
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

@media (max-width:1200px)
    .stadium-screen
        .title img
            max-width: 1200px
            margin: 0 auto
        .suv
            left: -5%
        .car
            right: -5%
@media (max-width:745px)
    .stadium-screen
        #stadium
            bottom: -8%
        .title img
            height: 325px
        .suv
            left: -20%
            top: 47%
        .car
            right: -20%
            top: 48%
        .light.left
            top: -1300px
            left: -1300px
        .light.right
            top: -1300px
            right: -1300px
</style>