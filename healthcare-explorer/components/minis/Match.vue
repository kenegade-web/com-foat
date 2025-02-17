<template lang='pug'>
.match-mini(:class='handleClass')
    template(v-if='wonMatch')
        .result(v-html='data[current].game.complete')
    template(v-else)
        .left
            .tile(v-for='item, i in data[current].game.options.slice(0,4)' v-html='item' :data-match='i + 1' :style='{order: random1[i]}' @click='handleClick' ref='tile')
        .right
            .tile(v-for='item, i in data[current].game.options.slice(4,8)' v-html='item' :data-match='i + 1' :style='{order: random2[i]}' @click='handleClick' ref='tile')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'taskData' }), ...mapState(['current', 'matchRight', 'firstMatch', 'prevMatch', 'wonMatch']),
        handleClass() {
            return {
                c1: this.matchRight.includes(1),
                c2: this.matchRight.includes(2),
                c3: this.matchRight.includes(3),
                c4: this.matchRight.includes(4),
            }
        },
        random1() {
            return [...Array(4).keys()].sort(() => 0.5 - Math.random())
        },
        random2() {
            return [...Array(4).keys()].sort(() => 0.5 - Math.random())
        }
    },
    watch: {
        wonMatch(val) {
            this.$store.commit('handleComplete', 'correct')
        }
    },

    methods: {
        handleClick(e) {
            this.$store.commit('handleMatch', e)
            this.firstMatch === 0 ? (
                e.target.classList.remove('active'),
                e.target.classList.add('wrong'),
                this.prevMatch.classList.add('wrong'),
                this.$refs.tile.forEach((item) => {
                    item.classList.remove('active')
                }),
                setTimeout(() => {
                    e.target.classList.remove('wrong'),
                        this.prevMatch.classList.remove('wrong')
                }, 650)
            ) : e.target.classList.add('active')
        }
    }
}
</script>

<style lang='sass' scoped>
.match-mini
    @include flex-center-absolute
    flex-flow: row wrap
    width: 60%
    left: 20%
    height: 50%
    top: 25%
    z-index: 10
    .result
        font-size: 1.5rem
        line-height: 1.5
        font-weight: 500
        color: $cb-white
    .left, .right
        @include flex-center
        flex-flow: row wrap
        width: 50%
        height: 85%
        .tile
            @include flex-center
            width: 96%
            height: 10%
            font-size: 1.2rem
            font-weight: 600
            padding: 1.5rem 2rem
            background: color.scale($cb-secondary, $lightness: -20%)
            // background: darken($cb-secondary, 20%)
            border: $cb-secondary 4px solid
            transition: border-color 0.35s ease
            cursor: pointer
            &:hover, &.active
                border-color: color.scale($cb-secondary, $lightness: 20%)
                background-color: $cb-primary
            &.wrong
                animation: wrong ease-in-out 0.65s 2
            &.active
                pointer-events: none
    &.c1
        .tile:nth-child(1)
            background: color.scale($x-green, $lightness: -8%)
            border-color: $x-green
            animation: none
    &.c2
        .tile:nth-child(2)
            background: color.scale($x-green, $lightness: -8%)
            border-color: $x-green
            animation: none
    &.c3
        .tile:nth-child(3)
            background: color.scale($x-green, $lightness: -8%)
            border-color: $x-green
            animation: none
    &.c4
        .tile:nth-child(4)
            background: color.scale($x-green, $lightness: -8%)
            border-color: $x-green
            animation: none
    &.c5
        .tile:nth-child(5)
            background: color.scale($x-green, $lightness: -8%)
            border-color: $x-green
            animation: none
    &.c6
        .tile:nth-child(6)
            background: color.scale($x-green, $lightness: -8%)
            border-color: $x-green
            animation: none
@keyframes wrong
    0%
        background:  color.scale($cb-secondary, $lightness: -20%)
        border-color: $cb-secondary

    50%
        background: color.scale($x-red, $lightness: -8%)
        border-color: $x-red

    100%
        background:  color.scale($cb-secondary, $lightness: -20%)
        border-color: $cb-secondary
@media (max-height: 700px)
    .match-mini
        @include flex-center-absolute
        flex-flow: row wrap
        width: 82%
        left: 9%
        height: 56%
        top: 22%
        z-index: 10
        .left, .right
            height: 75%
            .tile
                @include flex-center
                height: 10%
                font-size: 1.33rem
                padding: 1.5rem
        .result
            height: 75%
            width: 70%
            justify-items: center
            align-content: center
</style>
