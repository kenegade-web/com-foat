<template lang="pug">
.video-modal
    header
        span &nbsp;
    section
        .videoFrame
        //- iframe(src='https://player.vimeo.com/video/795386585?loop=false&byline=false&portrait=false&title=false&speed=true&transparent=0&gesture=media&autoplay=1' allowfullscreen allowtransparency autoplay allow='autoplay')
    footer
        button.primary(@click='handleView') Skip
</template>

<script>
import { mapState } from 'vuex'
import Player from '@vimeo/player'
export default {
    mounted() {
        this.setVideo(983350773)
    },
    data() {
        return {
            player: Object,
            featureVideoPlayed: false,
        }
    },
    computed:{
        ...mapState(['vidProgress', 'animate', 'view']),
        length() {
            return { width: `${this.vidProgress}%` }
        }
    },
    methods: {
        setVideo(val) {
            const options = {
                id: val ?? 795386585,
                controls: true,
                // autoplay: true,
                loop: false,
                width: '800',
                background: 1,
                muted: 0,
            }
            const bg = document.querySelector(`.videoFrame`)
            this.player = new Player(bg, options)
            this.player.getVideoId().then((id) => console.log(`player: ${id}`))

            if (val) {
                // console.log('in', val)
                this.player.on('bufferend', () => {
                    this.$store.commit('handleBuffered', true)
                })
                this.player.on('timeupdate', (vid) => {
                    if (vid.percent >= 0.97 && !this.featureVideoPlayed) {
                        this.featureVideoPlayed = true
                        this.player.pause()
                        // this.$store.commit('handleView')
                        setTimeout(() => {
                            this.$store.commit('setFreeze', false)
                        }, 1500)
                    }
                })
            }
        },
        handleView(val) {
            this.$store.commit('handleView')
        },
    }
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
    header, section, footer
        @include flex-center
        flex-direction: column
    section
        position: relative
        max-width: 100%
        width: 100%
        height: 100%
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
</style>