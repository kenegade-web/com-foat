<template lang="pug">
.golfVideo-module
    //- .dev
    //-     button(@click='handleNext') NEXT
    ModulesResultModal(v-if='showResult && !showPowerUp')
    ModulesPowerUpModal(v-if='showResult && showPowerUp')
    .video(:class='`v${videoId}`' :key='golfVideoId')
    .bg
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import Player from '@vimeo/player'
export default {
    computed: {
        ...mapGetters({ videoId: 'videoId' }),
        ...mapState(['view', 'playVideo', 'video', 'watched', 'golfShot', 'golfVideoId', 'golfSwings', 'golfBlock', 'golfResultString', 'showResult', 'showPowerUp'])
    },
    mounted() {
        this.setVideo(this.golfVideoId)
    },
    watch: {
        playVideo(val) {
            if (val) {
                this.$nextTick(() => {
                    this.setVideo(this.golfVideoId)
                })
            }
        },
        watched(val) {
            if (val === true) {
                this.$nextTick(() => {
                    this.$store.commit('showResult', true)
                    console.log('showResult', this.$store.state.showResult)
                })
            }
        },
    },
    methods: {
        setVideo(val) {
            const options = {
                id: val ?? 918708628,
                autoplay: false,
                loop: false,
                width: 'auto',
                background: 1,
                muted: 0,
            }
            const bg = document.querySelector(`.video.v${this.videoId}`)
            const player = new Player(bg, options)
            player.setCurrentTime(0)
            // player.setPlaybackRate('.25')
            player.getVideoId().then((id) => console.log(`player: ${id}`))
            player.play()

            if (val) {
                // console.log('in', val)
                player.on('bufferend', () => {
                    this.$store.commit('handleBuffered', true)
                })
                player.on('timeupdate', (vid) => {
                    if (vid.percent >= 0.97) {
                        player.pause()
                        this.$store.commit('handleWatched', true)
                        this.$store.commit('handlePlayVideo', false)
                        setTimeout(() => {
                            this.$store.commit('setFreeze', false)
                        }, 1500)
                    }
                })
            }
        },
        handleNext() {
            setTimeout(() => {
                this.$store.commit('setAnimate', 'golfVideo')
                setTimeout(() => this.$store.commit('setVideo', false), 1000)
            }, 1000)
        },
        getBlock() {
            return this.golfBlock === 2 && this.golfBlock === this.golfSwings ? 'Sand Trap' : this.golfBlock === 3 && this.golfBlock === this.golfSwings ? 'Water Hazard' : this.golfShot
        },
    },
}
</script>

<style lang="sass" scoped>
.golfVideo-module
    @include flex-center-absolute
    .video
        // display: none
        position: absolute
        width: 100%
        top: 0
        bottom: 0
        z-index: 2
        container-type: inline-size
    .bg
        @include flex-center-absolute
        background-size: cover
        z-index: 1
        background-image: url(~static/golf-bg-1.jpg)
        background-position: center center
    .dev
        display: flex
        flex-flow: column
        justify-content: space-between
        z-index: 20
        color: white
        height: 120px
        p
            font-size: 2rem
            text-transform: uppercase
        button
            position: relative
            bottom: -45vh
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .golfVideo-module
        .video
            // top: 140px
            bottom: 0px
        .bg.q0
            background-position: bottom
            background-size: 450%
</style>
<style lang="sass">
.golfVideo-module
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
