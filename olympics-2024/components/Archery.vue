<template lang="pug">
.archery-wrap
    ModulesGameIntro(v-if='gamePart === "intro"')
    ModulesQuestion(v-if='gamePart === "trivia"')
    ModulesHowTo(v-if='gamePart === "howto"')
    ModulesArcheryGame(v-if='gamePart === "action"')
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
.archery-wrap
    @include flex-center-absolute
    z-index: 10
</style>
