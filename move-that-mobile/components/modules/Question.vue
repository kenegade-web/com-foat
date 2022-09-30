<template lang='pug'>
.question-module 
    header
        h1 header
    section
        p question
    footer
        p answers
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState([]) }
}
</script>

<style lang='sass' scoped>
.question-module
    display: grid
    grid-template-rows: 1fr 2fr 2fr
    background: rgb(255 255 255 / 65%)
    width: 100%
    height: 100%
    max-height: 92%
    max-width: 84%
    border: 4px solid gray
    border-radius: 18px
    position: absolute
    header, section, footer
        @include flex-center
</style>