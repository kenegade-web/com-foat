<template lang='pug'>
.background-module
    include ../../assets/pug/index
    transitionGroup(name='fade') 
        .bg-start(v-if='view === "start" || view === "intro"', key='A')
            +bg-far
            .flashes
                +flashes
        .bg-select(v-if='view === "select"', key='B')
            +bg-select
        .bg-question(v-if='view === "question"', key='C')
            +bg-question
            .flashes
                +flashes2
    .circle-module(v-if='view !== "question"')
        +circle 
</template>

<script>
import { mapState } from 'vuex'
import { animations } from '@/assets/js'
export default {
    mixins: [animations],
    watch: {
        view(view) {
            this.spinCircle('90')
            if (view === 'select') {
                this.setSelect()
                this.playSelect()
            }
            if (view === 'question') {
                this.$nextTick(() => {
                    this.setQuestionScreen(this.currentCategory)
                    this.setScreens()
                    this.flashLights()
                    this.playQuestionScreen()
                })
            }
        },
    },
    data() {
        return {
            key1: 1,
            key2: 2,
        }
    },
    computed: {
        ...mapState(['view', 'currentCategory']),
    },
    methods: {},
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
    top: 90vh
    z-index: 0
    .circle
        display: flex
        align-items: center
        justify-content: center
    .path
        fill: transparent
.flashes, .flashes2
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
.flashes, .flashes2
    path
        fill: #b4badb
</style>