<template lang='pug'>
.background-module
    //- img.over(src='img/bg-over.png')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState(['view']) }
}
</script>

<style lang='sass' scoped>
.background-module
    @include flex-center-absolute
    // background-color: #e9e6f3
    z-index: 0
    background: url('~static/img/x-gradient-purple.jpg') no-repeat center center fixed
    background-size: cover
    img
        position: absolute
        width: 100%
        height: auto
        z-index: 0
        &.over
            z-index: 1
</style>