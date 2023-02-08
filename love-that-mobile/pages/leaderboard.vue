<template lang='pug'>
.leaderboard-page
    .modal 
        div top
        div
            span(v-for='el in leaderboard') {{ el.display_name }}
        div works
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    mounted() { this.$store.dispatch('getLeaderboard') },
    computed: { ...mapGetters({}), ...mapState(['leaderboard']) }
}
</script>

<style lang='sass' scoped>
.leaderboard-page
    display: flex
    justify-content: center
    align-items: center
    height: 98vh
    .modal
        display: grid
        grid-template-columns: 1fr 1fr
        grid-template-rows: 1fr 1fr 1fr 1fr
        height: 100%
        width: 100%
        max-width: 90vw
        max-height: 90vh
        & > div
            width: 100%
            height: 100%
            display: flex
            border: 2px solid tomato
        div:nth-child(1)
            grid-area: 1 / 1 / 2 / 3
        div:nth-child(2)
            grid-area: 2 / 1 / 5 / 2
        div:nth-child(3)
            grid-area: 2 / 2 / 5 / 3
@media (max-width: 720px)
    .leaderboard-page
        .modal
            grid-template-columns: 1fr
            div:nth-child(1)
                grid-area: 1 / 1 / 2 / 3
            div:nth-child(2)
                grid-area: 2 / 1 / 3 / 2
            div:nth-child(3)
                grid-area: 3 / 1 / 4 / 3
</style>