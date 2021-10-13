<template lang='pug'>
.result-screen
    div
        p Result Works!
</template>

<script>
export default {}
</script>

<style lang='sass' scoped>
.result-screen
    @include flex-center
    @include x-font
    @include full
    z-index: 19
    div
        @include flex-center
        width: 50%
        height: 50%
        background: $tt-blue
        border: 3px solid
        border-radius: 12px
    p
        color: $tt-white
</style>
