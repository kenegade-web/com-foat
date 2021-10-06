<template lang='pug'>
.button-screen
    button(@click='handleButton') Take The Towers
    button.glow Take The Towers
</template>

<script>
import { mapState } from 'vuex'
import gsap from 'gsap'
export default {
    computed: { ...mapState(['view']) },
    methods: {
        handleButton() {
            this.view === 'start' && this.zoomIn()
            this.view === 'intro' && this.handleView('next-howto')
        },
        zoomIn() {
            gsap.to('.view.outside', {
                scale: 1,
                y: '11%',
                duration: 1.5,
                scale: 1.6,
                ease: 'circ.out',
                // ease: 'expoScale(1, 1.65. power2.inOut)',
                onComplete: () => {
                    this.handleView('next-intro')
                },
            })
            gsap.to('.stage', {
                y: '-2%',
                width: '80%',
                duration: 1.5,
                ease: 'circ.out',
            })
            gsap.to('.button-screen button', {
                bottom: '4%',
                duration: 1.5,
                ease: 'circ.out',
            })
        },
        handleView(val) {
            this.$store.commit('handleView', val)
        },
    },
}
</script>

<style lang='sass' scoped>
.button-screen
    @include flex-center
button
    position: absolute
    border: 6px solid
    text-transform: uppercase
    border-radius: 50px
    padding: 1rem 2.5rem 0.8rem 2.5rem
    bottom: 12%
    animation: colors 8s infinite
    background: transparentize($tt-black, 0.8)
    z-index: 10
    &.glow
        filter: url(#glow)
        pointer-events: none
.inside-screen
    button
        bottom: 4%
</style>