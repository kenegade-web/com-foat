<template lang="pug">
.wind-meter(v-if ="!summary")
    include ../../../assets/pug/wind
    template
        .wind-number
            p {{golfWind[1]}}
            small mph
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
    width: 12vw
    height: 12vw
    top: 10%
    z-index: 999
    .wind-number
        @include x-font-bold
        position: absolute
        display: flex
        flex-flow: column
        justify-content: center
        align-items: center
        margin-bottom: -1.5rem
        color: white
        z-index: 1000
        p
            font-size: 3rem
            line-height: 2rem
            margin-top: -1rem
        small
            font-size: 1rem
        // transform: rotate(90deg)
    svg
        width: 100%
        height: 100%
        transform: rotate(90deg)
@media only screen and (min-width: 320px) and (max-width: 800px)
    .wind-meter
        width: 35vw
        height: 35vw
</style>
