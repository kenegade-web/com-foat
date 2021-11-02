<template lang="pug">
.game-screen
    Hud
    QuestionsContainer(v-if='view === "questions"')
    ScreensIntroOutro(v-if='view !== "questions"')
</template>

<script>
import gsap from 'gsap'
import { mapState } from 'vuex'
export default {
    mounted() {
        // this.preloadImages(['toy-box-bg.png','winter-box-bg.png', 'innovation-box-bg.png',  'toy-bg.jpg','winter-bg.jpg', 'innovation-bg.jpg','title-top.png'])
        this.fadeIn()
        this.$store.commit('setUpQuestions')
    },
    computed: { ...mapState(['view','gameOver']) },
    methods: {
        preloadImages(val) {
            let dir =
                process.env.NODE_ENV === 'production'
                    ? '/history-game/game/img/'
                    : 'img/'
            let imgs = []
            val.forEach((img) => (imgs = [...imgs, `${dir}${img}`]))
            imgs.forEach((path) => (new Image().src = path))
        },
        fadeIn() {
            gsap.fromTo(
                '.game-screen',
                { opacity: 0 },
                { opacity: 1, delay: 1, duration: 1 }
            )
        },
    },
    watch:{
      gameOver:function(val) {
        console.log('gameover '+val)
        val ? this.$store.commit('handleView','next-result') : null
      }
    }
}
</script>

<style lang="sass">
.game-screen
    @include flex-center
    @include full
    @include x-font-bold
    background: $tt-gray
    color: $tt-white
    font-size:1.8rem
    @media(max-width: 745px)
        min-height: 1400px
        max-height: 1400px
    @media(max-height: 376px)
      font-size:1.2rem
</style>
