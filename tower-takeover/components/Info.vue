<template lang='pug'>
.info-screen
    .background
        img(src='~/assets/img/fact-1.png')
</template>

<script>
import { mapState } from 'vuex'
import gsap from 'gsap'
export default {
    computed: { ...mapState(['showInfo']) },
    watch: {
        showInfo() {
            this.showInfo && this.infoSlide()
        },
    },
    methods: {
        infoSlide() {
            gsap.to('.info-screen', {
                top: '-30%',
                duration: 2,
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