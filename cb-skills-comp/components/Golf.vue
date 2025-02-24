<template lang="pug">
.golf-wrap
    ModulesVerticalModal(v-if='showCadE')
    ModulesGameIntro(v-if='gamePart === "intro" || gamePart === "chooseClub"')
    ModulesQuestion(v-if='gamePart === "trivia"')
    ModulesHowTo(v-if='gamePart === "howto"')
    ModulesGolfGame(v-if='gamePart === "action"')
</template>

<script>
    import { mapState } from 'vuex'
    import { mapGetters } from 'vuex';
    export default {
        mounted() {
            this.$store.dispatch('audio/handleAudio', { mode: 'play', audioId: 'archery_ambient' })
        },
        computed: {
            ...mapGetters({ data: 'introGolfData' }),
            ...mapState(['gamePart', 'showCadE']),
        },
        methods: {
            handleView() {
                this.$store.commit('handleView')
            },
        },
       
    }
</script>

<style lang="sass" scoped>
.golf-wrap
    @include flex-center
    z-index: 10
    width: 100%
   

</style>
