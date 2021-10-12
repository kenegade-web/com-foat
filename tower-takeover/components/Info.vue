<template lang='pug'>
.info-screen
    .background
        img(
            v-show='currentCategory === "category-1"',
            src='~/assets/img/fact-1.png'
        )
        img(
            v-show='currentCategory === "category-2"',
            src='~/assets/img/fact-2.png'
        )
        img(
            v-show='currentCategory === "category-3"',
            src='~/assets/img/fact-3.png'
        )
        img(
            v-show='currentCategory === "category-4"',
            src='~/assets/img/fact-4.png'
        )
        img(
            v-show='currentCategory === "category-5"',
            src='~/assets/img/fact-5.png'
        )
</template>

<script>
import { mapState } from 'vuex'
import gsap from 'gsap'
export default {
    computed: { ...mapState(['showInfo', 'currentCategory']) },
    watch: {
        showInfo() {
            gsap.set('.info-screen', { top: '-100%' })
            this.showInfo && this.infoSlide()
        },
    },
    methods: {
        infoSlide() {
            gsap.to('.info-screen', {
                top: '-30%',
                duration: 2.25,
                ease: 'back.out',
                onComplete: () => this.$store.commit('toggleFreeze'),
            })
        },
    },
}
</script>

<style lang='sass' scoped>
.info-screen
    @include full
    color: $tt-blue()
    top: -100%
    z-index: 18
    img
        width: 100%
</style>