<template lang='pug'>
.game-module
    .left
        svg
            use(xlink:href='#device')
    .center
        svg
            use(xlink:href='#device')
    .right
        svg
            use(xlink:href='#device')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState([]) }
}
</script>

<style lang='sass' scoped>
.game-module
    max-width: 1280px
    height: 100%
    @include flex-center
    align-items: center
    & > div
        display: flex
        justify-content: center
        max-height: 300px
        max-width: 270px
        margin-bottom: 80px
        height: 100%
</style>