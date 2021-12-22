<template lang='pug'>
.background-module
    include ../../assets/pug/index
    transition(name='fade') 
        .bg-start(v-if='view === "start"', :key='(key1 += 2)')
            +bg-far
            .flashes
                +flashes
        .bg-intro(v-else, , :key='(key2 += 2)')
            +bg-close
            .flashes
                +flashes-close
    .circle-module
        +circle
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '@/assets/js'
export default {
    mixins: [animations],
    mounted() {
        // this.sideLights()
    },
    data() {
        return {
            key1: 1,
            key2: 2,
        }
    },
    computed: {
        ...mapGetters({}),
        ...mapState(['data', 'view']),
    },
    methods: {
        exitZoom() {
            this.zoomBg()
        },
    }
}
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
        fill: transparent
.flashes
    position: absolute
    top: 0
.lights
    @include full
    @include flex-center
    .light
        position: absolute
        top: 0
        &.center
            background-image: url(/img/lights.png)
            background-size: contain
            width: 10000px
            height: 10000px
            top: -5100px
            opacity: 0.025
            filter: url('#blur')
.flashes
    path
        fill: #b4badb
</style>