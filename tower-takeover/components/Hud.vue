<template lang='pug'>
.hud-screen(:class='{ hud: view === "select" }')
    template(v-if='view === "select"')
        .button(
            v-for='(category, i) in data.categories',
            :class='`category-${i + 1}`'
        )
            button(@click='handleButton(`category-${i + 1}`)') {{ category }}
            button.glow {{ category }}
    template(v-else-if='view === "question"')
        .button.letter(
            v-for='(letter, i) in data.letterArray',
            :class='currentCategory'
        )
            button(@click='handleButton(`category-${i + 1}`)') {{ letter }}
            button.glow {{ letter }}
    template(v-else)
        .button.main
            button(@click='handleButton') Take the Towers
            button.glow Take the Towers
</template>

<script>
import { mapState } from 'vuex'
import gsap from 'gsap'
export default {
    computed: {
        ...mapState(['data', 'view', 'currentCategory']),
    },
    methods: {
        handleButton(val) {
            this.view === 'start'
                ? this.zoomIn()
                : this.view === 'intro'
                ? this.handleView('next-howto')
                : this.view === 'howto'
                ? this.stepOut()
                : null
            val && this.handleView(val)
        },
        handleView(val) {
            this.$store.commit('handleView', val)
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
                    this.handleView('next-howto')
                },
            })
            gsap.to('.stage', {
                y: '-2%',
                width: '80%',
                duration: 1.5,
                ease: 'circ.out',
            })
            gsap.to('.button.main', {
                top: '6%',
                duration: 1.5,
                ease: 'circ.out',
            })
        },
        stepOut() {
            gsap.to('.howto-screen .step', {
                opacity: 0,
                stagger: 0.25,
                ease: 'circ.inOut',
                onComplete: () => {
                    this.handleView('next-select')
                },
            }),
                gsap.to('.hud-screen', {
                    bottom: '-500px',
                    duration: 0.5,
                    ease: 'circ.inOut',
                })
            gsap.to('.hud-screen', {
                bottom: '-10px',
                duration: 0.5,
                delay: 0.75,
                ease: 'circ.inOut',
            })
        },
    },
}
</script>

<style lang='sass' scoped>
.hud-screen
    position: absolute
    width: 100%
    height: 200px
    bottom: 0
    display: flex
    justify-content: center
    z-index: 10
    &.hud
        &:after
            content: ''
            position: absolute
            display: block
            background: black
            border-radius: 12px 12px 0 0
            width: 100%
            height: 100%
            filter: url(#glow2)
            opacity: 0.2
    .button
        flex: auto
        display: flex
        max-width: 300px
        height: 100%
        justify-content: center
        align-items: center
        &.category-1
            button
                border-color: $x-orange
        &.category-2
            button
                border-color: $x-red
        &.category-3
            button
                border-color: $x-purple
        &.category-4
            button
                border-color: $x-green
        &.category-5
            button
                border-color: $x-blue
        &.letter
            button
                padding: 1rem 2.5rem 0.6rem 2.5rem
                font-size: 2rem
        button
            position: absolute
            display: block
            width: 270px
            font-size: 1.3rem
            border: 6px solid
            text-transform: uppercase
            border-radius: 50px
            padding: 0.8rem 0.5rem 0.7rem 0.5rem
            background: transparentize(black, 0.85)
            z-index: 10
            &.glow
                filter: url(#glow)
                pointer-events: none

        &.main
            position: absolute
            top: -50%
            width: 100%
            max-width: 100%
            button
                padding: 1rem 2.5rem 0.8rem 2.5rem
                font-size: 2rem
                width: auto
</style>