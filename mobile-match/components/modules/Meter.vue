<template lang='pug'>
.meter-module
    svg#meter(viewBox='0 0 150 38', width='100%', height='100%')
        path(d='M144,31h-11.83V6h11.83V31Z' :style='meterScore(1)' :class='currentClass(1)')
        path(d='M128.23,31h-11.83V6h11.83V31Z' :style='meterScore(2)' :class='currentClass(2)')
        path(d='M112.46,31h-11.83V6h11.83V31Z' :style='meterScore(3)' :class='currentClass(3)')
        path(d='M96.69,31h-11.83V6h11.83V31Z' :style='meterScore(4)' :class='currentClass(4)')
        path(d='M80.91,31h-11.83V6h11.83V31Z' :style='meterScore(5)' :class='currentClass(5)')
        path(d='M65.14,31h-11.83V6h11.83V31Z' :style='meterScore(6)' :class='currentClass(6)')
        path(d='M49.37,31h-11.83V6h11.83V31Z' :style='meterScore(7)' :class='currentClass(7)')
        path(d='M33.6,31h-11.83V6h11.83V31Z' :style='meterScore(8)' :class='currentClass(8)')
        path(d='M17.83,31H6V6h11.83V31Z' :style='meterScore(9)' :class='currentClass(9)')
        path(d='M144,2c2.21,0,4,1.79,4,4V31c0,2.21-1.79,4-4,4H6c-2.21,0-4-1.79-4-4V6c0-2.21,1.79-4,4-4H144m0-2H6C2.69,0,0,2.69,0,6V31c0,3.31,2.69,6,6,6H144c3.31,0,6-2.69,6-6V6c0-3.31-2.69-6-6-6h0Z' fill='#fff')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    mounted() { },
    computed: {
        ...mapGetters({}), ...mapState(['correct', 'incorrect']),
    },
    methods: {
        meterScore(val) {
            if (this.correct.includes(val)) {
                return { fill: '#31d400' }
            }
            if (this.incorrect.includes(val)) {
                return { fill: '#ff0055' }
            }
        }
    }
}
</script>

<style lang='sass' scoped>
.hud-module
    display: flex
    width: 100%
    #meter
        padding: 0.75rem
        path:not(:last-child)
            fill: #7368eb
</style>