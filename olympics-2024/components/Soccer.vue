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
