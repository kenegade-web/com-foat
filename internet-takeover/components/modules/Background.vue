<template lang='pug'>
.background-module
    include ../../assets/pug/index
    .circle-module
        +circle 
    .bg-color
    transition(name='fade')
        .bg-category(v-show='!video' :class='currentCategory')
    .bg-video(:class='currentCategory')
        video(v-if='view === "end"' playsinline autoplay loop muted nocontrols key='video-end')
            source(src='img/bg-rainbow.mp4' type='video/mp4')
        video(v-else-if='currentCategory === "category-1"' playsinline autoplay loop muted nocontrols key='video-1')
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
        ...mapState(['view', 'currentCategory', 'video']),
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
    background-image: url('~static/img/fade-gray.png')
    background-size: cover
    background-position: bottom
    z-index: 2
.bg-category
    position: absolute
    top: 0
    left: 0
    width: 100%
    height: 100%
    z-index: 1
    &.category-1
        background-color: $x-yellow
    &.category-2
        background-color: $x-orange
    &.category-3
        background-color: $x-red
    &.category-4
        background-color: $x-purple
// matches video
    // &.category-1
    //     background-color: #ff7700
    // &.category-2
    //     background-color: #f44a0e
    // &.category-3
    //     background-color: #e10050
    // &.category-4
    //     background-color: #6504df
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
    &.category-1, &.category-3, &.category-4
        width: 105%
        left: -2.5%
    &.category-2
        width: 105%
        left: -3.5%
    //     @media (min-width: 640px)
    //         max-width: 150%
.circle-module
    position: absolute
    width: 100%
    height: 100%
    top: -3vh
    z-index: 3
    opacity: 0
    .circle
        display: flex
        align-items: center
        justify-content: center
        height: 100%
        .path
            fill: white
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .circle-module
        top: 0
        width: 80%
</style>