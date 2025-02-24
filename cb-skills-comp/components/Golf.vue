<template lang="pug">
.golf-wrap
    //- .modal
    //-     img.cad-e(src='~/static/cad-e.svg')
    //-     h2.mb-5(v-html='data.copy2')
    //-     button.start(@click='handleView') OKAY
    ModulesGameIntro(v-if='gamePart === "intro"')
    ModulesQuestion(v-if='gamePart === "trivia"')
    ModulesHowTo(v-if='gamePart === "howto"')
    ModulesGolfGame(v-if='gamePart === "action"')
</template>

<script>
    import { mapState } from 'vuex'
    import { mapGetters } from 'vuex';
    export default {
        mounted() {
            this.$store.dispatch('audio/handleAudio', {mode:'play', audioId:'archery_ambient'})
        },
        computed: {
            ...mapGetters({ data: 'introGolfData' }),
            ...mapState(['gamePart']),
        },
        methods: {
            handleView() {
                this.$store.commit('handleView')
            },
        },
       
    }
</script>

<style lang="sass" scoped>
.golf-wrap
    @include flex-center
    z-index: 10
    width: 100%
    .modal
        @include flex-center-absolute
        width: 70%
        max-width: 1300px
        flex-flow: column
        justify-content: center
        max-height: 60vh
        box-shadow: 0 0 12px color.scale(darkblue, $alpha: -50%)
        // box-shadow: 0 0 12px transparentize($cb-primary, 0.5 )
        padding: 0 2.5%
        background: radial-gradient(ellipse, rgb(85, 138, 246) 27%, rgb(25, 42, 168) 66%, #192f61 100%)
        //  color.scale($cb-primary, $alpha: -3%)
        // background: transparentize($cb-primary, 0.03 )
        z-index: 100
        opacity: 1 // gsap
        transform: translateY(25%)
        color: white
        img
            &.cad-e
                scale: 0.75
                animation: rotatelogo 17s 1 
                -moz-animation: rotatelogo 17s 1 
                -webkit-animation: rotatelogo 17s 1 
                -o-animation: rotatelogo 17s 1 
                animation-iteration-count: infinite
                animation-timing-function: linear

@keyframes rotatelogo
    from
        transform: rotateZ(0deg)
    to
        transform: rotateZ(360deg)

</style>
