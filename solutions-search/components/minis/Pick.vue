<template lang='pug'>
.pick-mini
    template(v-if='wonPick')
        .result(v-html='data[current].response')
    template(v-else)
        .full
            .tile(v-for='item, i in data[current].game.options' v-html='item' :data-pick='i + 1' @click='handleClick' ref='tile')
</template>
    
<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'questionData' }), ...mapState(['current', 'pickRight', 'firstPick', 'prevPick', 'wonPick']),
        handleClass() {
            return {
                c1: this.pickRight.includes(1),
                c2: this.pickRight.includes(2),
                c3: this.pickRight.includes(3),
                c4: this.pickRight.includes(4),
                c5: this.pickRight.includes(5)
            }
        }
    },
    watch: {
        wonPick(val) {
            this.$store.commit('handleComplete', 'correct')
            val && setTimeout(() => this.$store.commit('handleModal'), 1500)
        }
    },

    methods: {
        handleClick(e) {
            e.target.classList.toggle('active')

            this.$store.commit('handlePick', e)
            // this.firstPick === 0 ? (
            //     e.target.classList.remove('active'),
            //     e.target.classList.add('wrong'),
            //     this.prevPick.classList.add('wrong'),
            //     this.$refs.tile.forEach((item) => {
            //         item.classList.remove('active')
            //     }),
            //     setTimeout(() => {
            //         e.target.classList.remove('wrong'),
            //             this.prevPick.classList.remove('wrong')
            //     }, 650)
            // ) : e.target.classList.add('active')
        }
    },
}
</script>
    
<style lang='sass' scoped>
.pick-mini
    @include flex-center-absolute
    flex-flow: row wrap
    width: 74%
    left: 14%
    height: 72%
    top: 15%
    z-index: 10
    .result
        font-size: 1.5rem
        font-weight: 500
        color: $cb-primary
    .full
        @include flex-center
        flex-flow: row wrap
        justify-content: space-around
        padding-bottom: 0.25rem
        width: 100%
        height: 100%
        .tile
            @include flex-center
            width: 46%
            height: 28%
            font-size: 1rem
            font-weight: 600
            padding: 1rem
            background: darken($cb-secondary, 20%)
            border: $cb-secondary 4px solid
            transition: border-color 0.35s ease
            cursor: pointer
            &:hover, &.active
                border-color: $cb-primary
            &.wrong
                animation: wrong ease-in-out 0.65s 2
    &.c1
        .tile:nth-child(1)
            background: darken($x-green, 8%)
            border-color: $x-green
            animation: none
    &.c2
        .tile:nth-child(2)
            background: darken($x-green, 8%)
            border-color: $x-green
            animation: none
    &.c3
        .tile:nth-child(3)
            background: darken($x-green, 8%)
            border-color: $x-green
            animation: none
    &.c4
        .tile:nth-child(4)
            background: darken($x-green, 8%)
            border-color: $x-green
            animation: none
    &.c5
        .tile:nth-child(5)
            background: darken($x-green, 8%)
            border-color: $x-green
            animation: none
@keyframes wrong
    0%
        background: darken($cb-secondary, 20%)
        border-color: $cb-secondary

    50%
        background: darken($x-red, 8%)
        border-color: $x-red

    100%
        background: darken($cb-secondary, 20%)
        border-color: $cb-secondary
</style>