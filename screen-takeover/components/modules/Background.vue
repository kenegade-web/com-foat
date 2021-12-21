<template lang='pug'>
.background-module
    include ../../assets/pug/index
    +bg-far
    .circle-module
        +circle
</template>

<script>
</script>

<style lang='sass' scoped>
.background-module
    @include full
    background-size: cover
    background-position: center
    z-index: -1
.circle-module
    position: absolute
    width: 100%
    height: 100vh
    top: 88vh
    z-index: 0
    .circle
        display: flex
        align-items: center
        justify-content: center
    .path
        fill: #3c4f6a
</style>