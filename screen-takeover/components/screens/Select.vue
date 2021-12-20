<template lang='pug'>
.game-screen
    p(@click='handleView("howto")') {{ data.test.msg }}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({}),
        ...mapState(['data']),
    },
    methods: {
        handleView(val) {
            this.$store.commit('handleView', val)
        },
    },
}
</script>

<style lang='sass' scoped>
.game-screen
    @include full
    @include flex-center
    background-image: url(/img/bg-select.jpg)
    background-size: cover
    background-position: center
    color: white
</style>