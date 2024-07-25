<template lang="pug">
.archery-wrap
    ModulesQuestion(v-if='gamePart === "trivia"')
    ModulesArcheryGame(v-else)
</template>

<script>
    import { mapState } from 'vuex'
    export default {
        computed: {
            ...mapState(['animate', 'score', 'view', 'gamePart']),
        },
        methods: {
            handleView(val) {
                this.$store.commit('handleView')
            },
        },
    }
</script>

<style lang="sass" scoped>
.archery-wrap
    @include flex-center-absolute
    z-index: 10
</style>
