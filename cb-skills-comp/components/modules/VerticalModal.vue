<template lang="pug">
.vertical-modal
    .modal
        img.cad-e(src='~/static/cad-e.svg')
        p.my-8(v-html='data.copy2')
        footer
            button.w-full(@click='handleView') OKAY
</template>

<script>
import { mapState, mapGetters } from 'vuex';

export default {
    computed: {
        ...mapState(['view']),
        ...mapGetters({ data: 'introGolfData' })
    },
    methods: {
        handleView() {
            this.$store.commit('setAnimate', 'hideCadE')
        },
    },
}
</script>

<style lang="sass" scoped>
.vertical-modal
    @include flex-center
    position: absolute
    width: 100%
    height: 100%
    z-index: 1000
    background: color.scale($cb-primary, $alpha: -25%)
    .modal
        @include flex-center-absolute
        width: 85vw
        height: auto
        max-width: 550px
        flex-flow: column
        justify-content: flex-start
        // max-height: 60vh
        border-radius: 100%
        padding: 0 2.5%
        background: radial-gradient(ellipse, rgb(85, 138, 246) 27%, rgb(25, 42, 168) 66%, #192f61 100%)
        opacity: 1 // gsap
        transform: translateY(5%)
        color: white
        font-weight: 100
        img
            margin-top: 5vh
            &.cad-e
                @include slowrotate
                max-width: 100px
        footer
            @include flex-center
            width: 100%
            button
                background: $cb-white
                color: $cb-primary
                &:hover
                    background: $cb-green
                    color: $cb-primary


            
</style>
