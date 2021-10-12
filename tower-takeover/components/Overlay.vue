<template lang='pug'>
.overlay-screen
    .lights.left
    .lights.right
    .flash.one(v-if='showFlash')
        img(src='~/assets/img/flash.svg')
    .flash.two(v-if='showFlash')
        img(src='~/assets/img/flash.svg')
    .flash.three(v-if='showFlash')
        img(src='~/assets/img/flash.svg')
    .flash.four(v-if='showFlash')
        img(src='~/assets/img/flash.svg')
    .flash.five(v-if='showFlash')
        img(src='~/assets/img/flash.svg')
    .flash.six(v-if='showFlash')
        img(src='~/assets/img/flash.svg')
    .flash.seven(v-if='showFlash')
        img(src='~/assets/img/flash.svg')
    .flash.eight(v-if='showFlash')
        img(src='~/assets/img/flash.svg')
    .flash.nine(v-if='showFlash')
        img(src='~/assets/img/flash.svg')
    .flash.ten(v-if='showFlash')
        img(src='~/assets/img/flash.svg')
    .flash.eleven(v-if='showFlash')
        img(src='~/assets/img/flash.svg')
    .flash.twelve(v-if='showFlash')
        img(src='~/assets/img/flash.svg')
    .flash.zero(v-if='showFlash')
        img(src='~/assets/img/flash.svg') 
    .shadow(:class='view')
</template>

<script>
import { mapState } from 'vuex'
import gsap from 'gsap'

export default {
    mounted() {
        this.$store.commit('toggleLights')
        setTimeout(() => {
            this.$store.commit('toggleLights')
        }, 3000)
        this.stadiumlights()
        this.sideLights()
        this.flashes()
        this.view === 'start' && this.screenScroll()
    },
    computed: {
        ...mapState(['view', 'playLights', 'showFlash']),
    },
    watch: {
        playLights() {
            console.log('works!')
            let lightsLeft = gsap.to('.lights.left', {
                rotation: '360',
                duration: 3,
                ease: 'power2.out',
                transformOrigin: '50% 50%',
            })
            let lightsRight = gsap.to('.lights.right', {
                rotation: '-360',
                duration: 3,
                ease: 'power2.out',
                transformOrigin: '50% 50%',
            })
            lightsLeft.pause()
            lightsRight.pause()

            this.playLights && lightsLeft.play() && lightsRight.play()

            // this.colors.forEach((color, i) => {
            //     gsap.to('#stadium.lights svg, #stadium.glow svg', {
            //         fill: color,
            //         delay: i,
            //     })
            // })
        },
    },
    methods: {
        stadiumlights() {
            let colors = [
                '#e6004d',
                '#e64f00',
                '#ffaa00',
                '#008558',
                '#1f69ff',
                '#6138f5',
            ]

            let tl = gsap.timeline({
                repeat: 5,
                onComplete: () =>
                    gsap.to('#stadium.lights svg, #stadium.glow svg', {
                        fill: '#b4eaff',
                    }),
            })

            tl.to('#stadium.lights svg, #stadium.glow svg', {
                fill: '#b4eaff',
                duration: 0.35,
                ease: 'power2.inOut',
            }).to('#stadium.lights svg, #stadium.glow svg', {
                fill: '#fdfff5',
                duration: 0.35,
                ease: 'power2.inOut',
            })
        },
        flashes() {
            gsap.fromTo(
                '.flash',
                {
                    opacity: 0,
                },
                {
                    opacity: 1,
                    stagger: 0.1,
                    duration: 0.1,
                    yoyo: true,
                    repeat: 3,
                    ease: 'rough.inOut',
                    onComplete: () => {
                        setTimeout(() => {
                            gsap.to('.flash', {
                                opacity: 1,
                                stagger: 0.1,
                                duration: 0.1,
                                yoyo: true,
                                repeat: 7,
                                ease: 'rough.inOut',
                                onComplete: () => {},
                            })
                        }, 2000)
                    },
                }
            )
        },
        sideLights() {
            gsap.to('.light.left', {
                rotation: '225',
                duration: 3,
                ease: 'power2.out',
                transformOrigin: '50% 50%',
            })
            gsap.to('.light.right', {
                rotation: '-225',
                duration: 3,
                ease: 'power2.out',
                transformOrigin: '50% 50%',
            })
        },
        screenScroll() {
            gsap.to('.outside-screen .screen.background', {
                backgroundPositionX: '100%',
                backgroundSize: '175%',
                duration: 18,
                yoyo: true,
                repeat: -1,
                ease: 'none',
            })
        },
    },
}
</script>

<style lang='sass' scoped>
.overlay-screen
    position: absolute
    inset: 0
    pointer-events: none
    & > div
        position: absolute
        width: 100%
        height: 100%
    .flash
        width: 70px
        height: 70px
        z-index: 13
        opacity: 0
        &.zero
            width: 60px
            height: 60px
            bottom: 7%
            left: 7%
        &.one
            bottom: 10%
            left: 20%
        &.two
            width: 60px
            height: 60px
            bottom: 5%
            left: 90%
        &.three
            width: 40px
            height: 40px
            bottom: 20%
            left: 65%
        &.four
            width: 30px
            height: 30px
            bottom: 18%
            left: 35%
        &.five
            bottom: 5%
            left: 70%
        &.six
            width: 25px
            height: 25px
            bottom: 24%
            left: 15%
        &.seven
            bottom: 3%
            left: 30%
        &.eight
            width: 20px
            height: 20px
            bottom: 17%
            left: 80%
        &.nine
            width: 40px
            height: 40px
            bottom: 21%
            left: 55%
        &.ten
            width: 30px
            height: 30px
            bottom: 25%
            left: 45%
        &.eleven
            bottom: 6%
            left: 55%
        &.twelve
            width: 25px
            height: 25px
            bottom: 26%
            left: 33%
    .lights.left
        background-image: url(~assets/img/lights.png)
        background-size: contain
        width: 10000px
        height: 10000px
        left: -5250px
        top: -5250px
        opacity: 0.85
        z-index: 13
        filter: url('#glow2')
    .lights.right
        background-image: url(~assets/img/lights.png)
        background-size: contain
        width: 10000px
        height: 10000px
        right: -5250px
        top: -5250px
        opacity: 0.85
        z-index: 13
        filter: url('#glow2')
    .shadow
        background-image: url(~assets/img/overlay-2.png)
        background-size: cover
        z-index: 12
</style>