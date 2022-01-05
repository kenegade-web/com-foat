<template lang='pug'>
.background-module
    include ../../assets/pug/index
    transitionGroup(name='fade') 
        .bg-start(v-if='view === "start" || view === "intro"', key='a')
            +bg-far
            .flashes
                +flashes
        .bg-select(v-if='view === "select"', key='b')
            +bg-select
        .bg-question(v-if='view === "question" || view === "end"', key='c')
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
    computed: {
        ...mapState(['view']),
    },
    mounted() {
        setTimeout(() => {
            this.$store.commit('preloadImages', [
                'bg-close.jpg',
                'bg-select.jpg',
                'bg-question.jpg',
            ])
        }, 1500)
    },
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
.flashes
    position: absolute
    top: 0
    path
        fill: #b4badb
</style>