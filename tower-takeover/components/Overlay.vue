<template lang='pug'>
.overlay-screen
    .shadow(:class='view')
</template>

<script>
import { mapState } from 'vuex'
export default {
    computed: { ...mapState(['view']) },
}
</script>

<style lang='sass' scoped>
.overlay-screen
    position: absolute
    inset: 0
    pointer-events: none
    z-index: 12
    & > div
        position: absolute
        width: 100%
        height: 100%
    .shadow
        background-image: url(~assets/img/overlay-2.png)
        background-size: cover
</style>