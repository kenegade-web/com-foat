<template lang='pug'>
.howto-screen
    .title How to Play
    .steps(class="w-2/3")
        .step
          img(src='/img/step-1.svg', class="mx-auto w-full")
        .step
          img(src='/img/step-2.svg', class="mx-auto w-full")
        .step
          img(src='/img/step-3.svg', class="mx-auto w-full")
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
                duration: 0.5,
                delay: 1,
                stagger: 0.35,
                ease: 'none',
                onComplete: () => {
                    this.$store.commit('toggleFreeze')
                },
            }),
                gsap.to('.howto-screen .title', {
                    opacity: 1,
                    duration: 0.35,
                    delay: 1.5,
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
    flex-wrap: wrap
    height: auto
    top: 15vh
    .title
        width: 100%
        font-size: 4rem
        color: $tt-white
        text-transform: capitalize
        letter-spacing: 3px
        margin-bottom: 2rem
        opacity: 0
        z-index: 15
    .steps
        max-width: 75vw
        display: flex
        justify-content: space-between
        align-items: flex-start
        z-index: 15
        .step
            flex: 1
            margin: 2%
            opacity: 0

@media(max-width: 745px)
    .howto-screen
        justify-content: flex-start
        .steps
            flex-flow: row wrap
            justify-content: center
            margin: 0 auto
            width: 80%
            .step
                flex: 0 46%
</style>
