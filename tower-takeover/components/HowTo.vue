<template lang='pug'>
.howto-screen
    .title How to Play
    .steps
        .step
            .inner
                img(src='~assets/img/step-1.png')
        .step
            .inner
                img(src='~assets/img/step-2.png')
        .step
            .inner
                img(src='~assets/img/step-3.png')
</template>

<script>
import gsap from 'gsap'
export default {
    mounted() {
        this.stepIn()
    },
    beforeUnmount() {
        this.stepOut()
    },
    methods: {
        stepIn() {
            gsap.to('.howto-screen .step', {
                opacity: 1,
                duration: 1,
                delay: 1.25,
                stagger: 0.25,
                ease: 'circ.inOut',
                onComplete: () => {
                    this.$store.commit('toggleFreeze')
                },
            }),
                gsap.to('.howto-screen .title', {
                    opacity: 1,
                    duration: 0.25,
                    delay: 2.25,
                })
        },
    },
}
</script>

<style lang='sass' scoped>
.howto-screen
    @include flex-center
    @include x-font
    @include full
    flex-direction: column
    .title
        font-size: 4rem
        color: $tt-white
        text-transform: uppercase
        letter-spacing: 3px
        text-shadow: 0 0 30px transparentize($tt-white, 0.35)
        margin-bottom: 2rem
        opacity: 0
        z-index: 15
    .steps
        max-width: 70%
        height: 600px
        display: flex
        justify-content: space-between
        align-items: flex-start
        z-index: 15
        .step
            flex: 1
            margin: 2%
            background: $tt-blue
            border-radius: 12px
            box-shadow: 0 2px 30px 0 transparentize(darken($tt-blue,10%), 0.5 )
            opacity: 0
            .inner
                display: flex
                position: relative
                width: 100%
                height: 100%
                border: 3px solid transparentize($tt-white, 0)
                border-radius: 10px
                &:after
                    content: ''
                    position: absolute
                    width: 100%
                    height: 100%
                    border: 1px solid $tt-white
                    border-radius: 10px
                    pointer-events: none
                    filter: url(#glow2)
</style>