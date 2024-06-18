<template lang='pug'>
div(class="pop-over" :class="'popover'+ popoverClass")
    button.discovery.closer(@click="toggleDiscovery") X
    p.text-2xl(v-html="this.currentDiscovery")
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    props: {
        currentDiscoveryIndex: Number,
        currentDiscovery: String

    },
    computed: {
        ...mapGetters({}), ...mapState(['view', 'discoveryClicked']),
        popoverClass() {
            switch (this.currentDiscoverIndex) {
                case 1:
                    return 'bottom-arrow-right first'
                    break
                case 2:
                    return 'bottom-arrow-left second'
                    break
                case 3:
                    return 'top-arrow-right third'
                    break
                case 4:
                    return 'top-arrow-left fourth'
                    break
                case 5: 
                    return 'top-arrow-right fifth'
                    break
            }
        }
    },
    methods: {
        toggleDiscovery() {
            this.$store.commit('handleDiscoveryClick')
        },
    }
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

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .background-module
        margin-top: 10vh
        img
            height: 100%
            margin-left: -100vw

</style>
