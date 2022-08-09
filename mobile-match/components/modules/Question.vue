<template lang='pug'>
.question-module(:class='[{ response }, { freeze }]')
    .question(v-if='view === "game" && !response')
        p {{ data.text }}
    button.primary(@click='handleNext' v-if='view === "game" && response') next question
    
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'questionData' }), ...mapState(['view', 'response', 'freeze']),

    },
    methods: {
        handleNext() {
            this.$store.commit('setQuestion')
        }
    }
}
</script>

<style lang='sass' scoped>
.question-module
    @include flex-center
    align-items: flex-start
    width: 100%
    height: 100%
    padding-top: 1rem
    &.response
        align-items: center
    .question
        width: 100%
        max-width: 68%
        opacity: 0
        @media (max-width: 980px)
            max-width: 94%
        p
            font-size: 1.75rem
            line-height: 1.25
            text-align: center
</style>