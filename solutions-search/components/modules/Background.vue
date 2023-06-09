<template lang='pug'>
.background-module
    transition(name='fade')
        img(v-if='intro' src='img/bg-room-1-backdrop-2.jpg')
        img(v-else src='img/bg-room-1-backdrop.jpg')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState(['view', 'intro']) }
}
</script>

<style lang='sass' scoped>
.background-module
    @include flex-center-absolute
    background-color: #e9e6f3
    z-index: 0
    img
        position: absolute
        width: 100%
        height: 100%
        z-index: 0
</style>