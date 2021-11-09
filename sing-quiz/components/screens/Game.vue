<template lang='pug'>
.game-screen(:class='view')
    main
        ScreensIntro(v-if='view === "intro"')
        ScreensQuestion(v-if='view === "question"')
        ScreensResult(v-if='view === "result"')
    ModulesAudio
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState(['view']) },
}
</script>

<style lang='sass' scoped>
.game-screen
    @include flex-center
    main
        position: absolute
        top: 0
        bottom: 0
        width: 690px
        height: 100%
        font-family: museo-sans, sans-serif
        color: $x-white
        background-color: $x-gray
        box-shadow: 0 0 16px rgb(0 0 0 / 40%), 0 0 160px rgb(0 0 0 / 70%)
        @media (min-width: 1080px)
            width: 1080px
    &.question, &.result
        main
            position: relative
</style>