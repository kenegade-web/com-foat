<template lang='pug'>
.office-mini 
    template(v-if='wonOffice')
        .result(v-html='data[current].response')
    template(v-if='metaGameOpen')
    .meta
        .question(v-html='data[current].game.copy')
        #pick.tile(v-for='item, i in data[current].game.options' v-html='item' :data-pick='i + 1' ref='tile' @click='handleClick')
</template>
    
<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'taskData' }), ...mapState(['current', 'metaGameOpen', 'wonOffice']),
    },
    mounted() {
        // this.handleItemClick()
        this.$store.commit('preloadImages',
            ['bg-room-3-backdrop.jpg'])
    },
    watch: {
        wonOffice(val) {
            this.$store.commit('handleComplete', 'correct')
        }
    },

    methods: {
        handleClick(e) {
            console.log(e.currentTarget.dataset.pick === '4')
            e.currentTarget.dataset.pick === '4'
                ? (e.currentTarget.classList.add('right'),
                    this.$store.commit('handleComplete', 2),
                    setTimeout(() => {
                        this.$store.commit('handleOffice', 2)
                    }, 650),
                    this.$store.commit('handleFreeze', { val: true, time: 2000 }),
                    setTimeout(() => {
                        this.$store.commit('handleMetaGame')
                    }, 1500))
                : (e.currentTarget.classList.add('wrong'),
                    this.$store.commit('handleFreeze', { val: true, time: 1000 })
                )
            this.$refs.tile.forEach((item) => {
                item.classList.remove('active')
            })
            setTimeout(() => {
                e.target.classList.remove('wrong', 'active')
            }, 650)
        }
    },
}
</script>
    
<style lang='sass' scoped>
.office-mini
    width: 100%
    position: absolute
    .result
        @include flex-center-absolute
        top: 0
        flex-flow: column
        width: 100%
        height: 500px
        font-size: 1.5rem
        font-weight: 600
        color: $cb-primary
        background: $cb-white
        z-index: 2
    .meta
        @include flex-center
        position: relative
        flex-flow: row wrap
        width: 90%
        height: 50%
        left: 5%
        margin-top: 18%
        padding: 1rem
        // background: transparentize($cb-black, 0.25)
        background: color.scale($cb-black, $alpha: -25%)
        .question
            @include flex-center
            font-size: 1rem
            font-weight: 600
            height: 60px
        .tile
            @include flex-center
            justify-content: flex-start
            width: 46%
            height: 42px
            font-size: 1rem
            font-weight: 600
            padding: 1rem
            margin: 1%
            background: color.scale($cb-secondary, $lightness: -20%)
            border: $cb-secondary 4px solid
            transition: border-color 0.35s ease
            cursor: pointer
            &:hover, &.active
                border-color: $cb-primary
            &.wrong
                animation: wrong ease-in-out 0.65s 2
            &.right
                animation: right ease-in-out 0.65s 2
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
@keyframes right
    0%
        background: color.scale($cb-secondary, $lightness: -20%)
        border-color: $cb-secondary

    50%
        background: color.scale($x-green, $lightness: -8%)
        border-color: $x-green

    100%
        background: color.scale($cb-secondary, $lightness: -20%)
        // background: darken($cb-secondary, 20%)
        border-color: $cb-secondary
@keyframes wrong
    0%
        background: color.scale($cb-secondary, $lightness: -20%)
        border-color: $cb-secondary

    50%
        background: color.scale($x-red, $lightness: -8%)
        border-color: $x-red

    100%
        background: color.scale($cb-secondary, $lightness: -20%)
        border-color: $cb-secondary
</style>