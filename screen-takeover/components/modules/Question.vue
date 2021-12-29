<template lang='pug'>
.question-module
    .questions
        .question {{ currentQuestion.text }}
        .options
            .option(v-for='(option, id) in currentQuestion.options')
                span(:id='`id-${id}`') {{ data.letterArray[id] }}
                span {{ option }}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({}),
        ...mapState(['data', 'currentCategory', 'currentQuestion']),
    },
    mounted() {
        this.$store.dispatch('handleQuestion')
    },
    methods: {
        handleView(val) {
            this.$store.commit('handleView', val)
        },
    },
}
</script>

<style lang='sass' scoped>
.question-module
    @include flex-center
    .questions
        position: absolute
        display: flex
        flex-direction: column
        justify-content: center
        align-items: center
        text-transform: uppercase
        text-shadow: 2px 8px 10px rgb(0 0 0 / 100%), 0 6px 18px rgb(255 255 255 / 55%)
        width: 100vh
        height: 30vw
        max-width: 800px
        max-height: 333px
        z-index: 90
        .question
            padding: 1rem 1rem 0.5rem 1rem
            height: 60%
            margin-left: 0.5rem
            text-align: left
        .options
            display: flex
            flex-wrap: wrap
            width: 100%
            height: 40%
            .option
                display: flex
                flex: 50%
                text-align: left
                span
                    &:nth-child(1)
                        width: 10%
                        margin-left: 5%
                    &:nth-child(2)
                        width: 85%
.category-1
    .option
        span:nth-child(1)
            color: $x-yellow
.category-2
    .option
        span:nth-child(1)
            color: $x-green
.category-3
    .option
        span:nth-child(1)
            color: $x-orange
.category-4
    .option
        span:nth-child(1)
            color: $x-blue
</style>