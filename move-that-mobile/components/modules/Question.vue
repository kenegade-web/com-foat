<template lang='pug'>
.question-module 
    header
    section
        p {{ data.text }}
    footer
        .option(v-for='option in options')
            button.primary {{ option }}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'questionData' }), ...mapState([]),
        options: data.options.slice(1)
    }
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