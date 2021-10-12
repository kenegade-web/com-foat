<template lang='pug'>
.meter-screen(:class='currentCategory')
    mixin tower
        #beams-glow
            svg
                use(xlink:href='#beams')
        #beams-shape
            svg
                use(xlink:href='#beams')
        #tower-glow
            svg
                use(xlink:href='#tower')
        #tower-shape
            svg
                use(xlink:href='#tower')
    .meter
        +tower
        #fill-shape
            svg
                svg#meter(viewBox='0 0 580 1135', width='100%', height='100%')
                    path#fill6(d='M288.16,393l15.9,89H272.27Z')
                    path#fill5(d='M268.9,500.88h38.53l14.45,80.94H254.45Z')
                    path#fill4(d='M251.08,600.68h74.17L340.67,687h-105Z')
                    path#fill3(d='M232.29,705.9H344l14.33,80.29H218Z')
                    path#fill2(d='M214.59,805.05H361.74l15.08,84.42H199.51Z')
                    path#fill1(d='M196.15,908.33h184l14.16,79.3H182Z')
</template>

<script>
import { mapState } from 'vuex'
import gsap from 'gsap'
export default {
    computed: {
        ...mapState([
            'currentCategory',
            'levelProgress',
            'categories',
            'colors',
        ]),
    },
    watch: {
        levelProgress() {
            if (this.levelProgress === 1) {
                this.fill('#fill1', 'M196.15,982.33h184l14.16,5.3H182Z')
                setTimeout(() => {
                    this.fill(
                        '#fill2',
                        'M214.59,885.05H361.74l15.08,4.42H199.51Z'
                    )
                }, 750)
            } else if (this.levelProgress === 2) {
                this.fill('#fill3', 'M232.29,781.9H344l14.33,4.29H218Z')
                setTimeout(() => {
                    this.fill('#fill4', 'M251.08,682.68h74.17L340.67,687h-105Z')
                }, 750)
            } else if (this.levelProgress === 3) {
                this.fill('#fill5', 'M268.9,578.88h38.53l14.45,2.94H254.45Z')
                setTimeout(() => {
                    this.fill('#fill6', 'M288.16,475l15.9,7H272.27Z')
                }, 750)
            }
        },
    },
    methods: {
        fill(val, path) {
            let currentColor =
                this.categories.includes(this.currentCategory) &&
                this.colors[this.categories.indexOf(this.currentCategory)]
            console.log(currentColor)

            gsap.set(val, { opacity: 1 })
            gsap.from(val, {
                attr: { d: path },
                duration: 0.75,
                ease: 'sine.inOut',
            })
            if (this.levelProgress === 3) {
                gsap.to('.meter-screen #beams-shape svg', {
                    fill: currentColor,
                })
                gsap.fromTo(
                    '.meter-screen #beams-glow svg',
                    {
                        opacity: 0,
                        fill: currentColor,
                    },
                    {
                        opacity: 1,
                        fill: currentColor,
                        yoyo: true,
                        repeat: 4,
                    }
                )
            } else {
                gsap.fromTo(
                    '.meter-screen #beams-glow svg',
                    {
                        opacity: 0,
                    },
                    {
                        opacity: 1,
                        yoyo: true,
                        repeat: 3,
                    }
                )
            }
        },
        glow(val) {
            gsap.to(
                '.meter-screen #beams-shape svg, .meter-screen #beams-glow svg',
                { fill: val }
            )
        },
    },
}
</script>

<style lang='sass' scoped>
.meter-screen
    display: flex
    flex-flow: row nowrap
    justify-content: space-around
    position: absolute
    width: 100%
    height: 100%
    z-index: 12
    min-width: 680px
    .meter
        position: absolute
        top: 4.5%
        right: -4%
        width: 100%
        height: 100%
        display: flex
        justify-content: flex-end
        align-items: flex-start
    svg
        width: 120%
        height: 120%
#beams-glow
    position: absolute
    height: 100%
    filter: url(#glow)
    animation: glowFade 4s infinite
    svg
        fill: $tt-white
        opacity: 0
#beams-shape
    position: absolute
    height: 100%
    svg
        fill: $tt-white
#tower-glow
    position: absolute
    height: 100%
    filter: url(#glow2)
    opacity: 0.35
    svg
        fill: $tt-white
#tower-shape
    position: absolute
    height: 100%
    svg
        fill: $tt-white
#fill-glow
    position: absolute
    height: 100%
    filter: url(#glow2)
#fill-shape
    position: absolute
    height: 100%

.category-1
    #fill-glow svg
        fill: lighten($x-orange, 50%)
    #fill-shape svg
        fill: $x-orange
.category-2
    #fill-glow svg
        fill: lighten($x-red, 50%)
    #fill-shape svg
        fill: $x-red
.category-3
    #fill-glow svg
        fill: lighten($x-purple, 50%)
    #fill-shape svg
        fill: $x-purple
.category-4
    #fill-glow svg
        fill: lighten($x-green, 50%)
    #fill-shape svg
        fill: $x-green
.category-5
    #fill-glow svg
        fill: lighten($x-yellow, 50%)
    #fill-shape svg
        fill: $x-yellow

#fill1, #fill2, #fill3, #fill4, #fill5, #fill6
    opacity: 0

.inside-screen .towers-screen
    svg
        height: 68%
        margin-top: -14%

// .category-1
//     @include currentColorMeter($x-orange)
// .category-2
//     @include currentColorMeter($x-red)
// .category-3
//     @include currentColorMeter($x-purple)
// .category-4
//     @include currentColorMeter($x-green)
// .category-5
//     @include currentColorMeter($x-blue)
</style>