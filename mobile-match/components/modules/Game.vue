<template lang='pug'>
.game-module(:class='[{ freeze }, { response }]')
    include ../../assets/pug/index
    .left
        .answer(v-html='answer1' :class='lengthClass')
        svg(@click='handleAnswer' :data-option='order[1]')
            +device
    .center
        .answer(v-html='answer2' :class='lengthClass')
        svg(@click='handleAnswer' :data-option='order[2]')
            +device
    .right
        .answer(v-html='answer3' :class='lengthClass')
        svg(@click='handleAnswer' :data-option='order[3]')
            +device
    span.response(v-show='response')
        h1(v-if='answer && response' v-html='data.response.right')
        h1(v-else v-html='data.response.wrong')
        p(v-html='data.response.copy')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    mounted() {
        this.$nextTick(() => this.$store.commit('setOrder'))
    },
    computed: {
        ...mapGetters({ data: 'questionData' }),
        ...mapState(['round', 'order', 'answer', 'response', 'freeze']),
        answer1() { return this.data && this.data.options[this.order[1]] },
        answer2() { return this.data && this.data.options[this.order[2]] },
        answer3() { return this.data && this.data.options[this.order[3]] },
        lengthClass() {
            if ((this.data && this.answer1.length < 7)
                && (this.data && this.answer2.length < 7)
                && (this.data && this.answer3.length < 7)) {
                return 'short'
            }
            if ((this.data && this.answer1.length > 80)
                || (this.data && this.answer2.length > 80)
                || (this.data && this.answer3.length > 80)) {
                return 'long'
            }
        }
    },
    methods: {
        handleAnswer(event) {
            +event.currentTarget.dataset.option === this.data.correct
                ? (this.$store.commit('setAnswer', true),
                    event.currentTarget.parentElement.classList.add('correct'),
                    this.handleAudio('play', 'correct'),
                    // setup google reporting

                    this.$store.commit('GA_DATASET', {
                        category: 'Round ' + this.round,
                        question: this.data.text,
                        choice: this.data.options[+event.currentTarget.dataset.option],
                        value: 1,
                        textvalue: 'correct'
                    }),
                    this.$nextTick(() => {
                        this.$store.commit('GA_DATAPUSH')
                    }))
                : (this.$store.commit('setAnswer', false),

                    event.currentTarget.parentElement.classList.add('incorrect'),
                    this.handleAudio('play', 'incorrect'),
                    // setup google reporting


                    this.$store.commit('GA_DATASET', {
                        category: 'Round ' + this.round,
                        question: this.data.text,
                        choice: this.data.options[+event.currentTarget.dataset.option],
                        value: 0,
                        textvalue: 'incorrect'
                    }),
                    this.$nextTick(() => {
                        this.$store.commit('GA_DATAPUSH')
                    }))
            event.currentTarget.parentElement.classList.add('active')
        },

        handleAudio(mode, id) {
            this.$store.dispatch('audio/handleAudio', {
                mode: mode,
                audioId: id,
            })
        },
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
        margin-bottom: 92px
        height: 100%
    &.response > div
        pointer-events: none
    .left, .center, .right
        z-index: 1
        &:before
            position: absolute
            display: block
            width: 45%
            top: -85%
        svg
            cursor: pointer
            &:hover > #inner
                fill: darken($mm-secondary, 5%)
            use
                pointer-events: none
        #inner
            transition: 0.25s all ease
    .left:before
        content: url('~static/img/arm.svg')
        top: var(--arm1)
        opacity: var(--armOpacity)
    .center:before
        content: url('~static/img/arm.svg')
        top: var(--arm2)
        opacity: var(--armOpacity)
    .right:before
        content: url('~static/img/arm.svg')
        top: var(--arm3)
        opacity: var(--armOpacity)
    .answer
        position: absolute
        width: 100%
        line-height: 1.1
        color: white
        font-size: 1.3rem
        max-width: 125px
        font-weight: 100
        pointer-events: none
        &.short
            font-size: 1.8rem
        &.long
            font-size: 1.2rem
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
        line-height: 1.15
        pointer-events: none
        margin-bottom: 80px
        opacity: 0
        h1
            width: 100%
            letter-spacing: -0.05rem
            font-size: 2.2rem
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
            fill: $mm-right !important
    .incorrect
        .answer
            color: transparent
            height: 0
            &:before
                content: url('~static/img/icon-wrong.svg')
                opacity: var(--iconOpacity)
        #inner
            fill: $mm-wrong !important
    .active svg
        pointer-events: none !important

@media only screen and (max-height: 650px) and (min-width: 1000px)
    .game-module
        transform: scale(0.94)
        & > div
            margin-bottom: 20px
        .left, .center, .right
            &:before
                margin-top: -24%
        .response
            width: 62%
            left: 30%
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .game-module
        transform: initial
        & > div
            margin-bottom: initial
        .left, .center, .right
            &:before
                margin-top: 0
        .response
            width: 36%
            left: 40%
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .game-module
        & > div
            display: flex
            justify-content: center
            align-items: center
            max-height: 300px
            max-width: 196px
            margin-bottom: 10px
        .left, .center, .right
            &:before
                width: 85%
                margin-top: -70%
        .response
            width: 62%
            left: 35%
        margin-bottom: 135px
</style>
