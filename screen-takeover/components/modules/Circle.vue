<template lang="pug">
.top-module
    include ../../assets/pug/index
    +top
</template>

<script>
import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { animations } from '@/assets/js'
import { mapState, mapGetters } from 'vuex'
export default {
    mixins: [animations],
    mounted() {
        gsap.registerPlugin(CustomEase)

    },
    computed: { ...mapGetters({}), ...mapState([]) },
    methods: {},
}
</script>

<style lang="sass" scoped>
.top-module
    position: absolute
    width: 100%
    height: 50vh
    bottom: -7vh
    z-index: 0
    .top
        display: flex
        align-items: center
        justify-content: center
    .path
        fill: white
</style>
