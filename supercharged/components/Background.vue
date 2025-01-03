<template lang="pug">
.background-module
    .targetBg
        .targetBox(:class="view === 'game' ?  (round === 1 ? 'round1' : 'round2') : 'hidden'")
        //- .targetBox(:class="round === 1 ? 'round1' : round === 2 ? 'round2' : 'hidden'")
            //- img(:src="view.bg")
    .bg-forward
    Stars
    .bg-back
</template>

<script>
import { mapState, mapGetters } from "vuex";
export default {
  computed: { ...mapGetters({ data: "introData" }), ...mapState(["view", "round"]) },
};
</script>

<style lang="sass" scoped>
.background-module
    position: fixed
    width: 100%
    height: 100%
    z-index: 0
    left: 0
    top: 0
    & > *
        position: absolute
        width: 100%
        height: 100%
        @include for_breakpoint(mobile)
            background-position: 44% 90%
    .targetBg
        display: flex
        flex-direction: column
        justify-content: center
        align-items: center
        .targetBox
            aspect-ratio: 1 / 1
            height: 19.75vw
            // height: 230px
            border: 4px solid white
            z-index: 10
            &.hidden
                opacity: 0
                transition: all 1s
            &.round2
                height: 14.5vw
    .bg-forward
        background: radial-gradient(ellipse at center, rgba(27, 39, 53, 0.9) 20%, rgba(9, 10, 15, 0.062745098) 100%)
        z-index: 10
    .bg-back
        background-color: radial-gradient(ellipse at center, #000 0%, darken($super-primary, 20%) 100%)
        background: url(~/static/superbg.jpg) repeat
@media (max-height: 700px) and (orientation: landscape)
    .background-module
        .targetBg
            .targetBox
                &.round2
                    height: 14vw
        .bg-forward
            background-color: radial-gradient(ellipse at center, rgba(27, 39, 53, 0.9) 45%, rgba(9, 10, 15, 0.252745) 100%)
            z-index: 10
</style>
