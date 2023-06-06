<template lang='pug'>
.dock-module(ref='dock')
    ModulesTimer
    .check-list
        template(v-for='(item, i) in categories')
            .item {{ item }}
                .check(:class='{complete: complete[i]}')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters(['categories']), ...mapState(['dock', 'complete'])
    },
}
</script>
clerk
<style lang='sass' scoped>
.dock-module
    @include flex-center-fill
    bottom: 0
    background: white
    font-size: 1.65rem
    border-top: 4px solid $cb-black
    box-shadow: 0 -50px 70px rgb(0 0 0 / 20%)
    z-index: 200
    .timer
        @include flex-center
        @include x-font-bold
        align-self: stretch
        width: 19%
        min-width: 250px
        padding-top: 0.25rem
        background: $cb-primary
        font-size: 1.65vw
        color: white
        border-bottom: 4px solid $cb-black
        border-left: 4px solid $cb-black
    .check-list
        display: flex
        flex-flow: row wrap
        width: 81%
        font-size: 1.1rem
        border-left: 4px solid $cb-black
        border-right: 4px solid $cb-black
        .item
            display: flex
            justify-content: space-between
            align-items: center
            width: 33.333%
            padding-left: 1rem
            font-size: 1.25vw
            border-bottom: 4px solid $cb-black
            .check
                position: relative
                width: 11%
                padding-left: 1rem
                aspect-ratio: 1/1
                outline: 4px solid $cb-black
                overflow: hidden
                &:before
                    content: ''
                    position: absolute
                    width: 100% 
                    height: 100%
                    left: 0
                    top: 0
                    transition: 0.35s all ease
                    opacity: 0
                &.complete:before
                    content: url(~/static/img/icon-right.svg)
                    height: 66%
                    width: 66%
                    left: 18%
                    top: 18%
                    opacity: 1

</style>