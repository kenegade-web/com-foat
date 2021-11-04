<template lang='pug'>
.intro-screen.fadeIn.duration-1000
    header
        .logo
            img(src='img/logo.png')
        .hero
            img(:src='data.image')
    section
        h1 {{ data.head }}
        p {{ data.copy }}
        button(@click='handleView') {{ data.button }}
    footer
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ data: 'intro' }), ...mapState([]) },
    methods: {
        handleView() {
            this.$store.commit('handleView', 'question')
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
        background-image: url(/img/bg-fade.png)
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
    footer
        width: 100%
        height: 100px
</style>