<template lang='pug'>
.background-module
    include ../../assets/pug/index
    .circle-module
        +circle 
    .bg-color
    .bg-video
        video(ref='video' playsinline autoplay loop muted nocontrols)
            source(src='img/bg-rainbow.mp4' type='video/mp4')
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
.bg-color
    position: absolute
    top: 0
    left: 0
    width: 100vw
    height: 180vh
    background-image: url('/img/fade-gray.png')
    background-size: cover
    background-position: bottom
    z-index: 1
.bg-video
    position: absolute
    left: 0
    top: 0
    width: 100%
    height: 100%
    background-size: cover
    z-index: 0
    video
        max-width: max-content
        height: 100%
        width: 200vh
        min-width: 100%
        min-height: 58.5vw
    //     @media (min-width: 640px)
    //         max-width: 150%
.circle-module
    position: absolute
    width: 100%
    height: 100%
    top: -3vh
    z-index: 2
    opacity: 0
    .circle
        display: flex
        align-items: center
        justify-content: center
        height: 100%
        .path
            fill: white
</style>