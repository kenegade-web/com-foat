<template lang='pug'>
.question-module 
    header
        p modal
    section
        p {{ data.text }}
    footer
        p(v-for='option in data.options') {{ option }}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ data: 'questionData' }), ...mapState([]) }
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