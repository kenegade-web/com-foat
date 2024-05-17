<template lang='pug'>
#background.background-module(:class="{'intro' : view !== 'intro', 'outro' : view === 'outro'}")
    img#park-bg(src="img/now_park_bg_2.jpg")
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState(['view']) },
}
</script>

<style lang='sass' scoped>
  .background-module
    position: relative
    width: 114vw
    height: 100vh
    
    z-index: 10

    // transition: all 1s
    transition-property: transform
    transition-duration: 1s 
    &.intro
        // margin-left: -20vw
        transform: scale(1.25)
    &.outro
        left: -20vw
        transform: scale(1.55)
    img
        max-width: none
        height: 100%
        margin-left:-40vw
</style>
