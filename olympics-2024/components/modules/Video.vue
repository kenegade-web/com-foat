<template lang="pug">
.video-modal
    header
        p Watch video for the knowledge you need on your CB Quest for Gold
    section
        .video-frame
            <iframe src="https://player.vimeo.com/video/990185922?h=8272103f6e" frameborder="0" allowfullscreen allow="autoplay; encrypted-media"></iframe>
    footer
        button.primary.fade-enter-active(:class="{'fade-enter' : hideSkip}" @click='handleNext') Skip
</template>

<script>
import { mapState } from 'vuex'
import Player from '@vimeo/player'
import gsap from 'gsap'
export default {
    data() {
        return {
            player: Object,
            featureVideoPlayed: false,
            hideSkip: true,
        }
    },
    mounted() {
        this.setVideo()
        window.player = this.player
        gsap.set('.video-modal', { y: '-100%', opacity: 0 })
        gsap.to('.video-modal', { duration: 1, y: 0, opacity: 1, ease: 'power4.out' })
    },
    computed: {
        ...mapState(['vidProgress', 'animate', 'view']),
        length() {
            return { width: `${this.vidProgress}%` }
        },
    },
    methods: {
        setVideo(val) {
            const vidFrame = document.querySelector('iframe')
            this.player = new Player(vidFrame)

            console.log(this.player)
            this.$nextTick(() => {
                this.player.play()
            })
            this.player.on('timeupdate', (vid) => {
                if (vid.percent >= 0.01 && !this.featureVideoPlayed) {
                    this.hideSkip = false
                }
                if (vid.percent >= 0.98 && !this.featureVideoPlayed) {
                    this.featureVideoPlayed = true
                    this.player.pause()
                    // this.$store.commit('handleView')
                    setTimeout(() => {
                        this.$store.commit('setFreeze', false)
                    }, 1500)
                }
            })
        },
        handleNext() {
            this.player.pause()
            this.$store.commit('setAnimate', 'fadeVideo')
        },
    },
}
</script>

<style lang="sass" scoped>
.video-modal
    @include flex-center
    @include max
    position: relative
    display: grid
    grid-template-rows: 0.5fr auto 1.5fr
    width: 100%
    height: auto
    top: 10%
    color: $cb-white
    opacity: 1 //
    // translate: 0 50% //
    background: $cb-dark
    z-index: 100
    border: 1px solid
    box-shadow: 0 0 150px black
    header, section, footer
        @include flex-center
        flex-direction: column
        p
            padding: 10px
            font-weight: 100
            color: #84a7f2
    section
        position: relative
        max-width: 100%
        width: 100%
        height: 100%
        .video-frame
            width: 100vh
            max-width: 1000px
            padding-bottom: 56.25%

            iframe
                width: 100%
                height: 100%
                position: absolute
                top: 0
                left: 0
                // padding-bottom: 54%
        // padding-bottom: 54%

    footer
        height: 100%
        align-items: flex-end
        justify-content: flex-start
        padding: 0
        button
            z-index: 99
            max-width: 350px
            margin: 1rem auto
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .video-modal
        grid-template-rows: 2fr auto 2fr
        header
            p
                padding: 15px 70px
        section
            flex-flow: column
            .video-frame
                width: 90vw
    footer
        .cb-kn-logo
            width: 250px
            align-self: flex-end
            margin-bottom: 1rem
            pointer-events: none
</style>
