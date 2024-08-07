<template lang="pug">
.soccer-wrap
    ModulesGameIntro(v-if='gamePart === "intro"')
    ModulesQuestion(v-if='gamePart === "trivia"')
    ModulesHowTo(v-if='gamePart === "howto"')
    ModulesSoccerGame(v-if='gamePart === "action"')
</template>

<script>
    import { mapState } from 'vuex'
export default {
        mounted() {
            this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'soccer_bg'})
        },
        computed: {
            ...mapState(['gamePart']),
        },
    }
</script>

<style lang="sass" scoped>
.soccer-wrap
    @include flex-center-absolute
    position: relative
    z-index: 1
</style>
