<template lang='pug'>
.howto-screen
    .steps
        .step
        .step
        .step
    .backdrop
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
                delay: 0.75,
                stagger: 0.25,
                ease: 'circ.inOut',
                onComplete: () => this.$store.commit('handleFreeze'),
            })
        },
    },
}
</script>

<style lang='sass' scoped>
.howto-screen
    @include flex-center
    @include full
    .steps
        width: 60%
        height: 600px
        display: flex
        justify-content: space-between
        align-items: flex-start
        z-index: 10
        .step
            flex: 0 30%
            height: 450px
            background: $tt-blue
            border-radius: 12px
            box-shadow: 0 0 22px 2px rgb(0 0 0 / 0.22)
            opacity: 0
    .backdrop
        @include full
        inset: 0
        z-index: 9
        background: rgb(0 0 0 / 0.5)
</style>