<template lang="pug">
.aim-module(v-if ="!summary")
    include ../../../assets/pug/golf
    template
        +aimGolf

</template>
<script>
import { mapState } from 'vuex'
export default {
    computed: {
        ...mapState(['summary', 'view']),
    },
}
</script>

<style lang="sass" scoped>
.aim-module
    margin-top: 1rem
    position: absolute
    display: flex
    justify-content: center
    align-items: flex-start
    width: 100%
    height: 100%
    top: -30%
    z-index: 999
    svg
        overflow: visible
@media only screen and (max-device-width: 480px) and (orientation: portrait)
    .aim-module
        top: -36%
</style>
