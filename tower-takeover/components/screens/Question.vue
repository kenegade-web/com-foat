<template lang='pug'>
.question-screen
    p question works!
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapState(['view']),
        ...mapGetters({ data: 'categories' }),
    },
}
</script>

<style lang='sass' scoped>
.question-screen
    @include flex-center
    background: $tt-white
    width: 100%
    height: 100%
    p
        color: $tt-black
</style>