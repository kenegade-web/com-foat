<template lang="pug">
.vertical-modal
    .modal.bonus
        img.cad-e(src='~/static/bonus/cad-e-alt.svg')
        p.mt-1.mb-8(v-html='data.copy2')
        footer
            button.w-full(@click='handleView') LET'S OPTIMIZE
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
            this.$store.commit('handleAnimate', 'hideCadE')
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
        max-width: 600px
        min-height: auto // global .modal
        aspect-ratio: 1
        flex-flow: column
        justify-content: flex-start
        // max-height: 60vh
        border-radius: 100%
        border: 3px solid $cb-white
        box-shadow: 0 0 20px $cb-primary
        padding: 0 2.5%
        background: radial-gradient(circle at top, #0d62ff 27%, #192f61 170%)
        transform: translateY(-5%)
        color: white
        // font-weight: 300'
        p
            width: 90%
        span
            font-weight: 600 !important
        img
            margin-top: 3vh
            
            &.cad-e
                // @include slowrotate
                max-width: 100px
        footer
            @include flex-center
            width: 100%
            button
                background: $cb-white
                color: $cb-primary
                font-weight: 400
                &:hover
                    background: $cb-green
                    color: $cb-primary
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .vertical-modal
        height: 110%
        bottom: -10vh
        top: 0
        .modal
            margin-top: -10vh
@media only screen and (max-device-width: 480px) and (orientation: portrait)
    .vertical-modal
        .modal
            width: 97%
</style>
