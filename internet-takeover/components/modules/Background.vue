<template lang='pug'>
.background-module
    include ../../assets/pug/index
    .circle-module
        +circle 
    .bg-color
    .bg-video
        video(v-if='currentCategory === "category-1"' playsinline autoplay loop muted nocontrols key='video-1')
            source(src='img/bg-video-1.mp4' type='video/mp4')
        video(v-else-if='currentCategory === "category-2"' playsinline autoplay loop muted nocontrols key='video-2')
            source(src='img/bg-video-2.mp4' type='video/mp4')
        video(v-else-if='currentCategory === "category-3"' playsinline autoplay loop muted nocontrols key='video-3')
            source(src='img/bg-video-3.mp4' type='video/mp4')
        video(v-else-if='currentCategory === "category-4"' playsinline autoplay loop muted nocontrols key='video-4')
            source(src='img/bg-video-4.mp4' type='video/mp4')
        video(v-else playsinline autoplay loop muted nocontrols key='video-0')
            source(src='img/bg-rainbow.mp4' type='video/mp4')
</template>

<script>
import { mapState } from 'vuex'
import { animations } from '@/assets/js'
export default {
    mixins: [animations],
    computed: {
        ...mapState(['view', 'currentCategory']),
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
    methods: {
        currentVideo() {
            return (
                this.currentCategory === 'category-1'
                    ? 'img/bg-video-1.mp4'
                    : this.currentCategory === 'category-2'
                        ? 'img/bg-video-2.mp4'
                        : this.currentCategory === 'category-3'
                            ? 'img/bg-video-3.mp4'
                            : this.currentCategory === 'category-4'
                                ? 'img/bg-video-4.mp4'
                                : 'img/bg-rainbow.mp4'
            )
        },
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