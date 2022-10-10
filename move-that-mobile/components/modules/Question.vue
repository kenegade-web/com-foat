<template lang='pug'>
.question-module 
    header
        p {{ category }}
    section
        p {{ data.text }}
    footer
        .option(v-for='option, i in options')
            button(@click='handleAnswer' :data-option='i + 1').primary {{ option }}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'questionData', category: 'category' }), ...mapState([]),
        options() { return this.data.options.slice(1) }
    },
    methods: {
        handleAnswer(event) {
            +event.target.dataset.option === this.data.correct
                ? (this.$store.commit('handleAnswer', true),
                    event.currentTarget.classList.add('correct'))
                : (this.$store.commit('handleAnswer', false),
                    event.currentTarget.classList.add('incorrect'))
            console.log(event)
        },
    },
}
</script>

<style lang='sass' scoped>
.question-module
    display: grid
    grid-template-rows: 0.5fr 2fr 1.5fr
    background: transparentize($mtm-white, 0.025)
    width: 100%
    height: 100%
    max-height: 98%
    max-width: 84%
    border: 16px solid $mtm-primary
    border-left: 32px solid $mtm-primary
    border-right: 32px solid $mtm-primary
    border-radius: 80px
    position: absolute
    z-index: 99
    header, section, footer
        @include flex-center
    footer
        flex-flow: row wrap
        align-items: flex-start
        padding-bottom: 20px
        .option
            width: 50%
            height: 40%
            &:nth-child(odd)
                text-align: right
                padding-right: 15px
            &:nth-child(even)
                text-align: left
                padding-left: 15px
            button
                max-width: 80%
                height: 100%
</style>