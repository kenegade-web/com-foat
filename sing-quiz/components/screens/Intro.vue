<template lang='pug'>
.intro-screen
    header
        img(src='img/logo.png')
    section
        img(:src='data.image')
        h1 {{ data.head }}
        p {{ data.copy }}
        button {{ data.button }}
    footer
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ data: 'intro' }), ...mapState([]) },
}
</script>

<style lang='sass' scoped>
.intro-screen
    header
        align-items: flex-start
        justify-content: center
        height: 600px
        img
            width: 40%
    section
        width: 100%
        background-image: url(/img/bg-fade.png)
        background-size: contain
        background-repeat: no-repeat
        background-position: top
        flex-direction: column
        img
            margin-top: -500px
            padding: 0 1rem
        h1
            font-size: 3.65rem
            font-weight: 700
            margin-top: 2rem
        p
            font-family: open-sans, sans-serif
            font-size: 2rem
            padding: 2rem 4rem
            min-height: 400px
    footer
        width: 100%
        height: 100px
    > *
        @include flex-center
</style>