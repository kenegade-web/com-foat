<template lang='pug'>
.question-module
    .questions(:class='{ truefalse }')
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
        this.trueFalse()
    },
    data() {
        return {
            truefalse: false,
        }
    },
    methods: {
        handleView(val) {
            this.$store.commit('handleView', val)
        },
        trueFalse() {
            this.currentQuestion.options.length <= 2 && (this.truefalse = true)
        },
    },
}
</script>

<style lang='sass' scoped>
.question-module
    @include full
    @include flex-center
    .questions
        position: absolute
        display: flex
        flex-direction: column
        justify-content: flex-start
        align-items: center
        text-transform: uppercase
        line-height: 1.25
        text-shadow: 2px 8px 10px rgb(0 0 0 / 100%), 0 6px 18px rgb(255 255 255 / 55%)
        width: 100%
        height: 100%
        max-width: 800px
        max-height: 333px
        opacity: 1
        z-index: 90
        &.truefalse
            justify-content: flex-end
        .question
            padding: 1rem 1rem 0.5rem 1rem
            width: 100%
            margin: 0 0 1.5rem 0.5rem
            text-align: left
        .options
            display: flex
            flex-wrap: wrap
            width: 100%
            height: 40%
            .option
                display: flex
                flex: 50%
                padding: 1rem 0 0 0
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