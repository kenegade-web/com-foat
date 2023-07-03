<template lang='pug'>
.background-module
    Transition(name='fade')
        img(v-if='room === 2 && !intro' src='img/bg-room-2-backdrop.jpg')
    Transition(name='fade')
        img(v-if='room === 1 && !intro' src='img/bg-room-1-backdrop-a.jpg')
    Transition(name='fade')
        img(v-if='intro && room === 2 || outro && room === 2' src='img/bg-room-2-backdrop-a.jpg')
    Transition(name='fade')
        img(v-if='intro && room === 1 || outro && room === 1' src='img/bg-room-1-backdrop-2.jpg')
        //- img(v-else-if='room === 2 && !intro && !isOffice' src='img/bg-room-2-backdrop.jpg')
        //- img(v-else-if='room === 2 && !intro && isOffice' src='img/bg-room-3-backdrop.jpg')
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