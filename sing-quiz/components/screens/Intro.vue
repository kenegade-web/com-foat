<template lang='pug'>
.intro-screen(@click='handleView')
    header
        .logo(:class='fade()')
            img(src='img/logo.png')
        .hero(:class='bounce()')
            img(:src='data.image')
    section
        h1(:class='fade()') {{ data.head }}
        p(:class='fade()', v-html='data.copy')
        button(:class='fade()') {{ data.button }}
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
            el.classList.add('selected')
            setTimeout(() => {
                el.classList.remove('selected')
                this.$store.commit('handleView', 'question')
                this.$store.commit('handleScroll', 0)
            }, 600)
          this.handleAudio('play', 'button_click')
          setTimeout(()=>{
            this.handleAudio('play', 'music')
          }, 200);
            // xurealEX.gameEventStart()
        },
        bounce() {
            return !this.isFade && ['ball', 'duration-1250']
        },
        fade() {
            return !this.isFade && ['fadeIn', 'duration-1250']
        },
         handleAudio(mode, id) {
            console.log('mode:' + mode + '; id: ' + id)
            this.$store.dispatch('audio/handleAudio', {
                mode: mode,
                audioId: id,
            })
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
            margin: -150px auto 0 auto
            width: 600px
    section
        @include flex-center
        flex-direction: column
        width: 100%
        padding-top: 65px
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
            line-height: 1.25
            padding: 0 2rem 2rem 2rem
        button
            font-size: 2.25rem
            height: 100px
</style>
