<template lang="pug">
.vertical-modal
    .modal
        img.cad-e(src='~/static/cad-e.svg')
        p.mb-12(v-html='data.copy2')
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
        width: 70%
        max-width: 500px
        flex-flow: column
        justify-content: flex-start
        // max-height: 60vh
        border-radius: 300px 300px 0 0
        padding: 0 2.5%
        background: radial-gradient(ellipse, rgb(85, 138, 246) 27%, rgb(25, 42, 168) 66%, #192f61 100%)
        opacity: 1 // gsap
        transform: translateY(5%)
        color: white
        font-weight: 100
        img
            margin-top: 5vh
            &.cad-e
                scale: 0.75
                animation: rotatelogo 17s 1 
                -moz-animation: rotatelogo 17s 1 
                -webkit-animation: rotatelogo 17s 1 
                -o-animation: rotatelogo 17s 1 
                animation-iteration-count: infinite
                animation-timing-function: linear
        footer
            @include flex-center
            width: 100%
            button
                background: $cb-white
                color: $cb-primary
                &:hover
                    background: $cb-green
                    color: $cb-primary

@keyframes rotatelogo
    from
        transform: rotateZ(0deg)
    to
        transform: rotateZ(360deg)
            
</style>
