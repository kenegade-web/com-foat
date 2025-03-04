<template lang="pug">
.wind-meter(v-if ="!summary")
    include ../../assets/pug/wind
    template
        .wind-number(v-html='golfWind')
        +windMeter

</template>
<script>
import { mapState } from 'vuex'
export default {
    computed: {
        ...mapState(['golfWind', 'view', 'summary']),
    },
}
</script>

<style lang="sass" scoped>
.wind-meter
    position: absolute
    display: flex
    align-items: center
    justify-content: center
    width: 10vw
    height: 10vw
    top: 5%
    z-index: 999
    .wind-number
        @include x-font-bold
        position: absolute
        font-size: 3rem
        color: white
        z-index: 1000
        // transform: rotate(90deg)
    svg
        width: 100%
        height: 100%
        transform: rotate(90deg)
    
</style>
