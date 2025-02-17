<template lang='pug'>
.reception-mini(:class="{'full': wonReception}")
    template(v-if='wonReception')
        .overlay
            .result(v-html='data[current].game.complete')
            button#submit(@click='handleNext') Next
    template(v-else)
        .overlay(v-if='result')
            .result(v-html='data[current].game.wrongChoice' v-if='wrongChoice')
            .result(v-html='data[current].game.tooFew' v-else-if='tooFew')
            .result(v-html='data[current].game.tooMany' v-else)
        ul.full#checkbox(v-else)
            li.tile(v-for='item, i in data[current].game.options' :data-pick='i + 1' ref='tile' @click='handleClick')
                img(src='img/checkbox-check.svg')
                img(src='img/checkbox.svg')
                span(v-html='item')
        button#submit(@click='checkList' v-if='!result') Submit
</template>
    
<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'taskData' }), ...mapState(['current', 'wonReception', 'receptionRight', 'tooFew', 'tooMany','wrongChoice']),
    },
    data() {
        return {
            result: false
        }
    },
    mounted() {
        this.$store.commit('handleFreeze', { val: true, time: 1500 })
    },
    watch: {
        wonReception(val) {
            this.$store.commit('handleComplete', 'correct')
        },
        result(val) {
            (val == true && !this.wonReception)?
            setTimeout(() => {
                this.result = false
                this.$store.commit('resetReception')
            }, 3500) : null
        }
    },

    methods: {
        handleClick(e) {
            e.target.classList.toggle('active')
            this.$store.commit('handleReception', e)
        },
        checkList() {
            this.wonReception ? this.$store.commit('handleComplete', 'correct') :
                this.showResult()
        },

        showResult() {
            this.result = true
        },
        handleNext() {
            this.$store.commit('handleEnd')
        }
    },
}
</script>
    
<style lang='sass' scoped>
.reception-mini
    @include flex-center-absolute
    flex-direction: column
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
        width: 80%
        margin: auto
        margin-bottom: 1rem
    .full
        @include flex-center
        display: grid
        grid-template-columns: repeat(4, 1fr)
        padding-bottom: 0.25rem
        width: 100%
        height: 45%
        .tile
            @include flex-center
            width: 80%
            aspect-ratio: 3/1
            padding: 10px
            margin: auto
            text-align: left
            justify-content: flex-start
            // background: darken($cb-secondary, 20%)
            cursor: pointer
            img
                width: 25%
                pointer-events: none
                display: none
                margin-right: 10px
            span
                // @include flex-center
                text-align: left
                font-weight: 600
                font-family: montserrat, sans-serif
                font-size: 1rem
                padding-top: 6px
                width: 100%
                color: $cb-white
                z-index: 100
                pointer-events: none
            &:hover, &.active
                border-color: $cb-primary
            &.wrong
                animation: wrong ease-in-out 0.65s 2
            &.right
                animation: right ease-in-out 0.65s 2
            &.active
                img:first-child
                    display: block
            &:not(.active)
                img:nth-child(2)
                    display: block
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
    .reception-mini
        .full
            height: 42%
            .tile
                span
                    // @include flex-center
                    text-align: left
                    font-weight: 400
                    font-family: montserrat, sans-serif
                    font-size: .95rem
                    padding-top: 6px
                    width: 100%
                    color: $cb-white
                    z-index: 100
                    pointer-events: none
        button
            height: initial
            font-size: 1rem
            padding: .5rem
            max-width: 180px

</style>