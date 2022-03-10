<template lang='pug'>
p Works!
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState([]) }
}
</script>

<style lang='sass'>
#app
    font-family: Avenir, Helvetica, Arial, sans-serif
    -webkit-font-smoothing: antialiased
    -moz-osx-font-smoothing: grayscale
    text-align: center
    color: #2c3e50
    font-size: 1.25rem
    font-weight: 700
    margin-top: 60px
</style>