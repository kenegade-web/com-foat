<template lang='pug'>
.overlay-screen
    .shadow
</template>

<script>
export default {
    data() {
        return {}
    },
}
</script>

<style lang='sass' scoped>
.overlay-screen
    position: absolute
    inset: 0
    pointer-events: none
    z-index: 9
    & > div
        width: 100%
        height: 100%
    .shadow
        background-image: url(~assets/img/overlay-1.png)
        background-size: cover
</style>