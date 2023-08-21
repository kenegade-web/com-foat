<template lang='pug'>
.background-module
    img.over(src='img/bg-over.png')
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
    background-color: #e9e6f3
    z-index: 0
    // background-image: linear-gradient(to right, rgba(233,230,243,0.21) 20%,rgba(233,230,243,1) 20%,rgba(233,230,243,1) 80%,rgba(233,230,243,1) 80%,rgba(233,230,243,0) 80%),url(/img/mm-gradient.png)
    // background-size: cover
    img
        position: absolute
        width: 100%
        height: auto
        z-index: 0
        &.over
            z-index: 1
</style>