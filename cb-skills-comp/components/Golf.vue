<template lang="pug">
.golf-wrap
    ModulesVerticalModal(v-if='showCadE')
    ModulesGameIntro(v-if='gamePart === "intro" || gamePart === "chooseClub"')
    ModulesHowTo(v-if='gamePart === "howto"')
</template>

<script>
import { mapState } from 'vuex'
import { mapGetters } from 'vuex'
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
    height: 100%
</style>
