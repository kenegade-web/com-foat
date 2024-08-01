<template lang="pug">
.basketball-wrap
    ModulesGameIntro(v-if='gamePart === "intro"')
    ModulesQuestion(v-if='gamePart === "trivia"')
    ModulesHowTo(v-if='gamePart === "howto"')
    ModulesBasketballGame(v-if='gamePart === "action"')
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
.basketball-wrap
    @include flex-center-absolute
    z-index: 10
</style>
