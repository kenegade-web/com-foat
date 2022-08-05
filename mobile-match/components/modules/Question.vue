<template lang='pug'>
.question-module
    .question(v-if='view === "game"')
        p {{ data.text }}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'questionData' }), ...mapState(['view']),

    }
}
</script>

<style lang='sass' scoped>
.question-module
    @include flex-center
    align-items: flex-start
    height: 100%
    padding-top: 1rem
    .question
        width: 100%
        max-width: 68%
        @media (max-width: 980px)
            max-width: 94%
        p
            font-size: 1.75rem
            line-height: 1.25
            text-align: center
</style>