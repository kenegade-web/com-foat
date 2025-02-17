<template lang="pug">
.golf-wrap
    .modal
        h2(v-html='data.copy2')
    ModulesGameIntro(v-if='gamePart === "intro"')
    ModulesQuestion(v-if='gamePart === "trivia"')
    ModulesHowTo(v-if='gamePart === "howto"')
    ModulesGolfGame(v-if='gamePart === "action"')
</template>

<script>
    import { mapState } from 'vuex'
    import { mapGetters } from 'vuex';
    export default {
        mounted() {
            this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'archery_ambient'})
        },
        computed: {
            ...mapGetters({ data: 'introGolfData' }),
            ...mapState(['gamePart']),
        },
       
    }
</script>

<style lang="sass" scoped>
.golf-wrap
    @include flex-center-absolute
    z-index: 10
</style>
