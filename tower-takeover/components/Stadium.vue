<template lang='pug'>
figure.stadium-screen
    include ../assets/html/svg
    #stadium
        svg
            use(xlink:href='#stadium')
    #stadium
        svg
            use(xlink:href='#stadium-lights')
    #stadium.glow
        svg
            use(xlink:href='#stadium-lights')
</template>

<script>
export default {
    data() {
        return {}
    },
}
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
            transform: scaleX(1.02)
            top: -1%
            animation: colors 8s infinite
        &.glow
            filter: url(#glow2)
</style>