<template lang='pug'>
.result-screen
    header
        h1 {{ data[highScore].head }}
        .hero(:class='fadeIn()')
            img(:src='data[highScore].image')
    section
        p(v-html='data[highScore].copy')
        button(@click='handleView') Play Again
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    mounted(){
      this.handleAudio('stop', 'music')
      this.$nextTick(()=>{
        this.handleAudio('play', 'endmusic')
      })
    },
    computed: {
        ...mapGetters({ data: 'results' }),
        ...mapState(['highScore']),
    },
    methods: {
        fadeIn() {
            return this.isFade
                ? ['fadeOut', 'duration-1000', 'delay-200']
                : ['ball', 'duration-1000']
        },
        handleView() {
            this.$store.commit('handleScroll', 0)
            this.$store.commit('handleView', 'restart')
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
.result-screen
    header
        height: 550px
        h1
            font-size: 2.75rem
            line-height: 1
            padding: 0 2rem
            font-weight: 700
            margin: 3rem 0 0 0
            height: 100px
            text-transform: uppercase
        .hero
            margin: 0 auto 0 auto
            width: 650px
            border: 2px solid transparentize(darken($x-gray, 2%), 0.2)
            box-shadow: 0 0 60px rgb(255 255 255 / 0.35), 0 8px 16px rgb(0 0 0 / 0.9)
    section
        @include flex-center
        flex-flow: row wrap
        width: 100%
        padding-top: 125px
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
            text-align: left
            font-size: 2rem
            line-height: 1.25
            padding: 1rem 2.5rem 1rem 3rem
            min-height: 350px
        button
            width: 90%
            height: 110px
            font-size: 1.9rem
            padding: 1rem 0.5rem
            margin: 0 0 3rem 0
            box-shadow: 0 0 40px rgb(255 255 255 / 0.2), 0 6px 16px rgb(0 0 0 / 0.6)
</style>
