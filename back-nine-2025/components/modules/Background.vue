<template lang='pug'>
.background-module
    .bg-transition
        img(src='~static/bonus/CB_Horizontal_TagLineTagline_White.svg')
    .over(v-if="view !=='golf'")
    .video(:class='`v${videoId}`' :key='videoId')
    .bg(v-if="view !=='golf'" :class='`q${question}`')
    .bg.golf(v-else)
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import Player from '@vimeo/player'
export default {
    computed: { ...mapGetters({ videoId: 'videoId' }), ...mapState(['view', 'playVideo', 'question', 'video', 'watched']) },
    mounted() {
        this.setVideo()
    },
    watch: {
        playVideo(val) {
            if (val) {
                this.$nextTick(() => {
                    this.setVideo(this.videoId)
                })
            }
        },
        watched(val) {
            if (val === false) {
                this.$nextTick(() => {
                    this.$store.commit('handleVideo')
                })
            }
        }
    },
    methods: {
        setVideo(val) {
            const options = {
                id: val ?? 918708628,
                autoplay: false,
                loop: false,
                width: 'auto',
                background: 1,
                muted: 0
            }
            const bg = document.querySelector(`.video.v${this.videoId}`)
            const player = new Player(bg, options)
            player.setCurrentTime(0)
            player.setPlaybackRate('2')
            player.getVideoId().then((id) => console.log(`player: ${id}`))
            player.play()

            if (val) {
                console.log('in', val)
                player.on('bufferend', () => {
                    this.$store.commit('handleBuffered', true)
                })
                player.on('timeupdate', (vid) => {
                    if (vid.percent >= 0.97) {
                        player.pause()
                        this.$store.commit('handleWatched', true)
                        setTimeout(() => {
                            this.$store.commit('setFreeze', false)
                        }, 1500)
                    }
                })
            }

        }
    },
}

</script>

<style lang='sass' scoped>
.background-module
    @include flex-center-absolute
    background-color: $cb-light
    .over
        position: absolute
        background: linear-gradient(to bottom,  rgba(0,0,0,0) 25%,rgba(7,13,63,0.75) 100%)
        width: 100%
        height: 100%
        z-index: 4
    .video
        position: absolute
        width: 100%
        top: 110px
        bottom: 50px
        z-index: 2
        container-type: inline-size
    .bg
        @include flex-center-absolute
        background-color: $cb-dark
        background-size: cover
        background-position: center
        z-index: 1
        &.q0
            background-image: url(~static/img/sawgrass_17_fromsite.webp)
        &:not(.q0)
            background-image: url(~static/img/cb9-bg-grass.jpg)
        &.golf
            background-image: url(~static/bonus/golf-bg-1.jpg)
                
    .bg-transition
        @include flex-center-absolute
        z-index: 1000000
        opacity: 0
        background-image: url(~static/bonus/cb_radial_gradient.svg)
        pointer-events: none
        img
            width: 50%
            height: auto
            object-fit: contain

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .background-module
        .video
            top: 140px
            bottom: 0px
        .over
            background: linear-gradient(to bottom,  rgba(0,0,0,0) 25%,rgba(7,13,63,0.5) 100%)
        .bg.q0
            background-position: bottom
            background-size: 450%
</style>
<style lang="sass">
.background-module
    .video
        iframe
            width: 100cqw !important
            height: 56.25cqw !important
            min-height: 100cqh
            min-width: 177.77cqh
            position: absolute !important
            top: 50% !important
            left: 50% !important
            transform: translate(-50%, -50%)
</style>