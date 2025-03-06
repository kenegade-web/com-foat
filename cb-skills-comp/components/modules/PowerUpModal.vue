<template lang="pug">
.vertical-modal
    .modal
        img.logo(src='~/static/powerup-logo.svg')
        h3(v-html='data[this.powerUpIndex].title')
        p.my-6(v-html='data[this.powerUpIndex].copy')
        footer
            button.w-full(@click='handleShotResult' v-html="data[this.powerUpIndex].button")
</template>

<script>
import { mapState, mapGetters } from 'vuex';
import gsap from 'gsap'
export default {
    computed: {
        ...mapState(['view', 'powerUpIndex', 'tempGolfVideoId']),
        ...mapGetters({ data: 'powerUpData' }),
    },
    mounted() {
        this.$store.commit('setAnimate', 'showModal')
    },
    methods: {
        handleShotResult() {
            this.$store.commit('setVideoId', this.tempGolfVideoId)
            this.$store.commit('showResult', false)
            this.$store.commit('handleWatched', false)
            this.$store.commit('setAnimate', 'golfVideo')
            this.$store.commit('showPowerUp', false)
            setTimeout(() => {
                this.$store.commit('handlePlayVideo', true)
            }, 1000)
        },
    },
}
</script>

<style lang="sass" scoped>
.vertical-modal
    @include flex-center
    position: absolute
    width: 100%
    height: 100%
    z-index: 1000
    background: color.scale($cb-primary, $alpha: -75%)
    .modal
        @include flex-center-absolute
        width: 85vw
        height: auto
        flex-flow: column
        justify-content: flex-start
        background: radial-gradient(circle at top, #0d62ff 27%, #192f61 170%)
        padding: 0 2.5%
        max-width: 1000px
        border-radius: 20px
        border: 3px solid $cb-white
        box-shadow: 0 0 20px $cb-primary
        transform: translateY(0%)
        color: white
        font-weight: 300
        img
            margin-top: 30px
            max-width: 500px
            margin-bottom: 20px
        h3
            font-size: 2rem
            font-weight: 500
            text-align: center
            margin: 0 auto
        p
            width: 90%
            font-size: 1.38rem
            span
                display: block
                font-weight: 800
                letter-spacing: -6px
                font-size: 5rem
                color: $cb-secondary
                margin-top: -1rem
                margin-bottom: 2rem
        footer
            @include flex-center
            width: 100%
            button
                background: $cb-white
                color: $cb-primary
                font-weight: 400
                &:hover
                    background: $cb-green
                    color: $cb-primary
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .vertical-modal
        .modal
            margin-top: -5vh
            padding: 5.5% 2%
            // min-height: 650px
            
</style>
