<template lang="pug">
.basketball-wrap
    ModulesGameIntro(v-if='gamePart === "intro"')
    ModulesQuestion(v-if='gamePart === "trivia"')
    ModulesHowTo(v-if='gamePart === "howto"')
    ModulesBasketballOver(v-if='gamePart === "action"')
    ModulesBasketballGame(v-if='gamePart === "action"')
</template>

<script>
import { mapState } from 'vuex'
export default {
    mounted() {
        this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'basketball_arena'})
    },
    computed: {
        ...mapState(['gamePart']),
    },
}
</script>

<style lang="sass" scoped>
.basketball-wrap
    @include flex-center-absolute
    // issue with BasketballOver - can bind a class if needed
    // z-index: 10
</style>
