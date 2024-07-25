<template lang="pug">
.background-module
    .bg-game(v-if='view === "soccer"  || view === "soccer" || view === "archery"|| view === "howto"' :class='`fade-enter ${view}-${gamePart}`')
    .bg-main
    .video(:class='`v${videoId}`' :key='videoId')

</template>

<script>
import { mapState, mapGetters } from 'vuex'
import Player from '@vimeo/player'
export default {
    computed: { ...mapGetters({ videoId: 'videoId', data: 'introData' }), ...mapState(['view', 'gamePart', 'playVideo', 'question', 'video', 'watched']) },
    data() {
        return {
            player: Object,
            bgVideoPlayed: false,
        }
    },
    mounted() {
        this.setVideo(983327332)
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
    },
    methods: {
        setVideo(val) {
            const options = {
                id: val ?? 983350773,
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
                        this.$store.commit('handleView')
                        setTimeout(() => {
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
    .disclaim
        height: auto
        width: 66%
        margin: 0 17%
        bottom: 20px
        z-index: 1000
        color: #a4cd75
        text-shadow: 0 0 20px rgb(34 34 34 / 40%)
        font-weight: 200
        font-size: 0.9rem
        padding: 0 3vw
        text-align: center
    .bg-main
        background-image: url(~static/planet-bg.jpg)
    .bg-game
        opacity: 0
        z-index: 3
        &.soccer-trivia
            opacity: 1
            background-image: url(~static/football-stadium.jpg)
        &.soccer-action
            opacity: 1
            background-image: url(~static/football-field.svg)
        &.archery-trivia
            opacity: 1
            background-image: url(~static/archery-field.jpg)
        &.archery-action
            opacity: 1
            background-image: url(~static/archery-bg.svg)
    .video
        opacity: 0
        position: absolute
        width: 100%
        top: 0
        // bottom: 50px
        z-index: 2
        container-type: inline-size


@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .background-module
        .disclaim
            width: 96%
            margin: 1rem 2%
        .bg-game
            background-size: 250%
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
</style>
