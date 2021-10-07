<template lang='pug'>
.howto-screen
    .steps
        .step
        .step
        .step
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
            gsap.to('.step', {
                opacity: 1,
                stagger: 0.35,
                ease: 'circ.inOut',
            })
        },
    },
}
</script>

<style lang='sass' scoped>
.howto-screen
    @include flex-center
    @include full
    z-index: 9
    .steps
        width: 60%
        height: 600px
        display: flex
        justify-content: space-between
        align-items: flex-start
        .step
            flex: 0 30%
            height: 450px
            background: $tt-blue
            border-radius: 12px
            box-shadow: 0 0 22px 2px rgb(0 0 0 / 0.22)
            opacity: 0
</style>