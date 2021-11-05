<template lang='pug'>
.intro-screen(@click='handleView')
    header
        .logo(:class='fade()') 
            img(src='img/logo.png')
        .hero(:class='bounce()')
            img(:src='data.image')
    section
        h1(:class='fade()') {{ data.head }}
        p(:class='fade()') {{ data.copy }}
        button(:class='fade()') {{ data.button }}
    footer
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    mounted() {
        setTimeout(() => {
            this.$store.commit('preloadImages', [
                'img-question-1.png',
                'img-question-2.png',
                'img-question-3.png',
                'img-question-4.png',
                'img-question-5.png',
                'img-question-6.png',
                'img-question-7.png',
                'img-question-8.png',
                'img-question-9.png',
                'img-question-10.png',
            ])
        }, 1000)
    },
    computed: { ...mapGetters({ data: 'intro' }), ...mapState([]) },
    methods: {
        handleView(event) {
            let el = event.srcElement
            // wait for animation complete
            el.classList.add('selected')
            setTimeout(() => {
                el.classList.remove('selected')
                this.$store.commit('handleView', 'question')
                this.$store.commit('handleScroll', 0)
            }, 600)
        },
        bounce() {
            return !this.isFade && ['ball', 'duration-1250']
        },
        fade() {
            return !this.isFade && ['fadeIn', 'duration-1250']
        },
    },
}
</script>

<style lang='sass' scoped>
.intro-screen
    header
        height: 400px
        .logo
            margin: 0.25rem auto
            width: 200px
        .hero
            margin: -170px auto 0 auto
            width: 650px
    section
        width: 100%
        padding-top: 150px
        background-image: url(~assets/img/bg-fade.png)
        background-size: contain
        background-repeat: no-repeat
        background-position: top
        h1
            font-size: 3.5rem
            padding: 0 1rem
            font-weight: 700
            margin-top: 2rem
        p
            font-family: open-sans, sans-serif
            font-size: 2rem
            padding: 2rem 4rem
            min-height: 350px
        button
            font-size: 2.25rem
            height: 100px
    footer
        width: 100%
        height: 300px
</style>