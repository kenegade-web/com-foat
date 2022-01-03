<template lang='pug'>
.end-module
    button(@click='handleRestart') restart
</template>

<script>
import { animations } from '@/assets/js'
import { mapState, mapGetters } from 'vuex'
export default {
    mixins: [animations],
    computed: {
        ...mapGetters({}),
        ...mapState([]),
    },
    mounted() {},
    methods: {
        handleRestart() {
            this.$store.commit('handleRestart')
            console.log('click')
        },
    },
}
</script>

<style lang='sass' scoped>
.end-module
    @include full
    @include flex-center
    top: 0
</style>