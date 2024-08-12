<template lang="pug">
.background-module
    .bg-transition
        img(src='~static/CB_USOPC_FullColor_r3.svg')
    .bg-game(v-if='view === "soccer" || view === "archery" || view === "basketball"' :class='`${view}-${gamePart}`')
    .bg-main(v-if='view === "intro" || view === "video" || view === "form"')
    .video(:class='`v${videoId}`' :key='videoId' v-if="view==='outro'")
    .video(:class='`v${videoId}`' :key='videoId' v-else)

</template>

<script>
import { mapState, mapGetters } from 'vuex'
import Player from '@vimeo/player'
import gsap from 'gsap'
export default {
    computed: { ...mapGetters({ videoId: 'videoId', data: 'introData' }), ...mapState(['view', 'gamePart', 'playVideo', 'question', 'videoId', 'watched']) },
    data() {
        return {
            player: Object,
            bgVideoPlayed: false,
        }
    },
    mounted() {
        this.setVideo(this.videoId)
        this.preloadImages(['football-stadium.jpg', 'football-field.svg', 'archery-field-alt.jpg', 'archery-bg.svg', 'basketball-bg.png'])
    },
    watch: {
        playVideo(val) {
            if (val) {
                this.$nextTick(() => {
                    this.player.play()
                })
            }
        },
        watched(val) {
            if (val === false) {
                this.$nextTick(() => {
                    this.$store.commit('handleView')
                })
            }
        },
        videoId(val) {
            this.$nextTick(() => {
                val === 990303891 && (this.setVideo(val), gsap.to(`.video.v${this.videoId}`, { opacity: 1, onComplete: () => this.player.play() }))
            })
            // this.setVideo(val)
        },
    },
    methods: {
        preloadImages(val) {
            let dir =
                process.env.NODE_ENV === 'production'
                    ? '/quest-for-gold/game/'
                    : '/'
            let imgs = []
            val.forEach((img) => (imgs = [...imgs, `${dir}${img}`]))
            imgs.forEach((path) => (new Image().src = path))
        },
        setVideo(val) {
            const options = {
                id: val ?? 983327332,
                autoplay: false,
                loop: false,
                width: 'auto',
                background: 1,
                muted: 0,
            }
            const bg = document.querySelector(`.video.v${this.videoId}`)
            this.player = new Player(bg, options)
            this.player.setCurrentTime(0.5)
            // this.player.setPlaybackRate('.5')
            this.player.getVideoId().then((id) => console.log(`player: ${id}`))
            this.player.pause()

            if (val) {
                // console.log('in', val)
                this.player.on('bufferend', () => {
                    this.$store.commit('handleBuffered', true)
                })
                this.player.on('timeupdate', (vid) => {
                    if (vid.percent >= 0.97 && !this.bgVideoPlayed) {
                        this.bgVideoPlayed = true
                        this.player.pause()
                        this.videoId === 983327332 ? this.$store.commit('handleView') : this.$store.commit('setAnimate', 'playOutro')
                        setTimeout(() => {
                            this.bgVideoPlayed = false
                            this.$store.commit('setFreeze', false)
                        }, 1500)
                    }
                })
            }
        },
    },
}
</script>

<style lang="sass" scoped>
.background-module
    position: absolute
    width: 101%
    height: 101%
    z-index: 0
    left: -0.5%
    top: -0.5%
    & > *
        position: absolute
        width: 100%
        height: 100%
        background-size: cover
        background-position: 50% 80%
    .bg-transition
        @include flex-center-absolute
        z-index: 1000000
        opacity: 0
        background-image: url(~static/transition-bg.jpg)
        img
            width: 50%
            height: auto
            object-fit: contain
    .bg-main
        background-image: url(~static/planet-bg.jpg)
    .bg-game
        opacity: 0
        z-index: 3
        &.soccer-intro, &.soccer-trivia
            opacity: 1
            background-image: url(~static/football-stadium.jpg)
        &.soccer-howto, &.soccer-action
            opacity: 1
            background-image: url(~static/football-field.svg)
        &.archery-intro, &.archery-trivia
            opacity: 1
            background-image: url(~static/archery-field-alt.jpg)
        &.archery-howto, &.archery-action
            opacity: 1
            background-image: url(~static/archery-bg.svg)
        &.basketball-intro, &.basketball-trivia
            opacity: 1
            background-image: url(~static/bercy-arena.avif)
        &.basketball-howto, &.basketball-action
            opacity: 1
            background-image: url(~static/basketball-bg.png)
    .video
        opacity: 0
        position: absolute
        width: 100%
        top: -10px
        // bottom: 50px
        z-index: 2
        container-type: inline-size


@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .background-module
        .bg-game
            // background-size: 250%
            background-repeat: no-repeat
            background-position: 50% 0
            background-color: #00070d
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
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .background-module
        .video
            iframe
                top: 47% !important
</style>
