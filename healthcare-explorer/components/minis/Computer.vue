<template lang='pug'>
.computer-mini(:class="{'full': wonComputer}")
    template(v-if='wonComputer')
        .overlay
        .result(v-html='data[current].game.complete')
    template(v-else)
        .full
            #pick.tile(v-for='item, i in data[current].game.options' :data-pick='i + 1' ref='tile' @click='handleClick')
                img(:src='`img/${item.image}`')
                span(v-html='item.caption')
</template>
    
<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'taskData' }), ...mapState(['current', 'wonComputer']),
    },
    mounted() {
        this.$store.commit('handleFreeze', { val: true, time: 1500 })
    },
    watch: {
        wonComputer(val) {
            this.$store.commit('handleComplete', 'correct')
        }
    },

    methods: {
        handleClick(e) {
            e.target.classList.toggle('active')
            this.$store.commit('handleComputer', e)
        }
    },
}
</script>
    
<style lang='sass' scoped>
.computer-mini
    @include flex-center-absolute
    top: 0
    width: 77%
    left: 12%
    padding-left: 5%
    padding-right: 5%
    &.full
        height: 100%
    .overlay
        position: absolute
    .result
        font-size: 1.5rem
        line-height: 1.5
        font-weight: 500
        color: $cb-white
        width: 90%
    .full
        @include flex-center
        display: grid
        grid-template-columns: 1fr 1fr 1fr
        gap: 10px
        padding-bottom: 0.25rem
        width: 100%
        height: 100%
        .tile
            @include flex-center
            flex-direction: column
            width: 80%
            aspect-ratio: 2/1
            padding: 10px
            // text-align: left
            margin: auto
            // background: darken($cb-secondary, 20%)
            background: $cb-white
            border: $cb-secondary 5px solid
            transition: border-color 0.35s ease
            cursor: pointer
            img
                width: 55%
                pointer-events: none
            span
                @include flex-center
                font-weight: 600
                font-family: montserrat, sans-serif
                font-size: 1rem
                padding-top: 8px
                width: 100%
                color: $cb-primary
                z-index: 100
                pointer-events: none
            &:hover, &.active
                border-color: $mtm-yellow
                border-width: 5px
                // transition: border-width 0.35s ease
            &.wrong
                animation: wrong ease-in-out 0.65s 2
            &.right
                animation: right ease-in-out 0.65s 2
    &.c1
        .tile:nth-child(1)
            // background: darken($x-green, 8%)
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
@keyframes right
    0%
        // background: darken($cb-secondary, 20%)
        background: color.scale($cb-secondary, $lightness: -20%)
        border-color: $cb-secondary

    50%
        background: color.scale($x-green, $lightness: -8%)
        border-color: $x-green

    100%
        background: color.scale($cb-secondary, $lightness: -20%)
        border-color: $cb-secondary
@keyframes wrong
    0%
        background: color.scale($cb-secondary, $lightness: -20%)
        border-color: $cb-secondary

    50%
        // background: darken($x-red, 8%)
        background: color.scale($x-red, $lightness: -8%)
        border-color: $x-red

    100%
        background: color.scale($cb-secondary, $lightness: -20%)
        border-color: $cb-secondary
@media (max-height: 700px)
    .computer-mini
        .full
            gap: 5px
            .tile
                @include flex-center
                flex-direction: column
                width: 80%
                aspect-ratio: 2/1
                padding: 10px
                // text-align: left
                margin: auto
                // background: darken($cb-secondary, 20%)
                background: $cb-white
                border: $cb-secondary 4px solid
                transition: border-color 0.35s ease
                cursor: pointer
                img
                    width: 35%
                    pointer-events: none
                span
                    @include flex-center
                    font-weight: 600
                    font-family: montserrat, sans-serif
                    font-size: 1rem
                    padding-top: 8px
                    width: 100%
                    color: $cb-primary
                    z-index: 100
                    pointer-events: none

</style>