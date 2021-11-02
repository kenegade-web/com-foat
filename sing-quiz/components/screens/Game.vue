<template lang='pug'>
.game-screen
    main
        ScreensIntro
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState([]) },
}
</script>

<style lang='sass' scoped>
.game-screen
    @include flex-center
    main
        width: 800px
        font-family: museo-sans, sans-serif
        color: $x-white
        background-color: $x-gray
        box-shadow: 0 0 16px rgb(0 0 0 / 40%), 0 0 160px rgb(0 0 0 / 70%)
</style>