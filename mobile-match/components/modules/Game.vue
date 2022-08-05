<template lang='pug'>
.game-module
    .left
        .answer {{ data.options[order[1]] }}
        svg(@click='handleAnswer' :data-option='order[1]')
            use(xlink:href='#device')
    .center
        .answer {{ data.options[order[2]] }}
        svg(@click='handleAnswer' :data-option='order[2]')
            use(xlink:href='#device')
    .right
        .answer {{ data.options[order[3]] }}
        svg(@click='handleAnswer' :data-option='order[3]')
            use(xlink:href='#device')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    mounted() {
        this.$store.commit('setOrder')
    },
    computed: {
        ...mapGetters({ data: 'questionData' }), ...mapState(['order']),
    },
    methods: {
        handleAnswer(event) {
            +event.currentTarget.dataset.option === this.data.correct
                ? (this.$store.commit('setAnswer', true), console.log('correct'))
                : this.$store.commit('setAnswer')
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
</style>