<template lang='pug'>
.game-module
    include ../../assets/pug/index
    .left
        .answer(v-html='answer1' :class='shortClass(answer1)')
        svg(@click='handleAnswer' :data-option='order[1]')
            +device
    .center
        .answer(v-html='answer2' :class='shortClass(answer2)')
        svg(@click='handleAnswer' :data-option='order[2]')
            +device
    .right
        .answer(v-html='answer3' :class='shortClass(answer3)')
        svg(@click='handleAnswer' :data-option='order[3]')
            +device
    span.response
        h1(v-html='data.response.right')
        p(v-html='data.response.copy')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    mounted() {
        this.$store.commit('setOrder')
    },
    computed: {
        ...mapGetters({ data: 'questionData' }),
        ...mapState(['order', 'correct', 'incorrect', 'response']),
        complete() {
            return [...this.correct, ...this.incorrect]
        },
        answer1() { return this.data.options[this.order[1]] },
        answer2() { return this.data.options[this.order[2]] },
        answer3() { return this.data.options[this.order[3]] },
    },
    methods: {
        handleAnswer(event) {
            +event.currentTarget.dataset.option === this.data.correct
                ? (this.$store.commit('setAnswer', true),
                    event.currentTarget.parentElement.classList.add('correct'))
                : (this.$store.commit('setAnswer', false),
                    event.currentTarget.parentElement.classList.add('incorrect'))
            event.currentTarget.parentElement.classList.add('active')

        },
        shortClass(val) {
            return val.length < 7 && 'short'
        }
    }
}
</script>

<style lang='sass' scoped>
.game-module
    max-width: 1280px
    height: 100%
    @include flex-center
    align-items: center
    & > div
        display: flex
        justify-content: center
        align-items: center
        max-height: 300px
        max-width: 270px
        margin-bottom: 80px
        height: 100%
    .left, .center, .right
        &:before
            position: absolute
            display: block
            width: 45%
            top: -85%
        svg
            cursor: pointer
            use
                pointer-events: none
        #inner
            transition: 0.25s all ease
    .left:before
        content: url('~static/img/arm-1.svg')
        top: var(--arm1)
        opacity: var(--armOpacity)
    .center:before
        content: url('~static/img/arm-2.svg')
        top: var(--arm2)
        opacity: var(--armOpacity)
    .right:before
        content: url('~static/img/arm-3.svg')
        top: var(--arm3)
        opacity: var(--armOpacity)
    .answer
        position: absolute
        width: 100%
        line-height: 1.15
        color: white
        font-size: 1.3rem
        white-space: pre-wrap
        max-width: 125px
        pointer-events: none
        &.short
            font-size: 1.8rem
        &:before
            width: 60%
            height: auto
            display: block
            margin: -30% auto 0 auto
            opacity: 0
    .response
        @include x-font-bold
        display: flex
        justify-content: center
        flex-flow: column
        align-items: flex-start
        position: absolute
        width: 34%
        left: 40%
        height: 100%
        max-height: 300px
        text-align: left
        font-size: 1.55rem
        line-height: 1.25
        pointer-events: none
        margin-bottom: 80px
        h1
            width: 100%
            letter-spacing: -0.05rem
            font-size: 2rem
            color: $mm-primary
            text-align: left
            margin-bottom: 1rem
    .correct
        .answer
            color: transparent
            height: 0
            &:before
                content: url('~static/img/icon-right.svg')
                opacity: var(--iconOpacity)
        #inner
            fill: $mm-right
    .incorrect
        .answer
            color: transparent
            height: 0
            &:before
                content: url('~static/img/icon-wrong.svg')
                opacity: var(--iconOpacity)
        #inner
            fill: $mm-wrong
</style>