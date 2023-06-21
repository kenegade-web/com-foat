<template lang='pug'>
.background-module
    transition(name='fade')
        img(v-if='intro || outro' src='img/bg-room-1-backdrop-2.jpg')
        img(v-else-if='room === 1' src='img/bg-room-1-backdrop-a.jpg')
        img(v-else-if='room === 2 && !isOffice' src='img/bg-room-2-backdrop.jpg')
        img(v-else-if='room === 2 && isOffice' src='img/bg-room-3-backdrop.jpg')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState(['view', 'intro', 'outro', 'room', 'isOffice']) }
}
</script>

<style lang='sass' scoped>
.background-module
    @include flex-center-absolute
    background-color: #e9e6f3
    z-index: 0
    img
        position: absolute
        object-fit: cover
        width: 100%
        height: 100%
        top: 0
        z-index: 0
</style>