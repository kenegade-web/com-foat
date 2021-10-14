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
            this.showInfo ? this.slideInfo('down') : this.slideInfo('up')
        },
    },
    methods: {
        slideInfo(val) {
            console.log(val)
            gsap.set('.button button.category', {
                opacity: 0,
            })
            let down = gsap.to('.info-screen', {
                top: '-24%',
                duration: 2.25,
                delay: 1,
                ease: 'back.out',
                onComplete: () => {
                    gsap.to('.button button.category', {
                        opacity: 1,
                    })
                    this.$store.commit('toggleFreeze')
                },
            })
            let up = gsap.to('.info-screen', {
                top: '-100%',
                duration: 1.25,
                ease: 'back.in',
            })
            down.pause()
            up.pause()
            val === 'down' ? down.play() : up.play()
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