<template lang='pug'>
.game-module
    include ../../assets/pug/index
    ModulesQuestion(v-if='modal')
    ModulesStatus-modal(v-if='showStatus')
    .tally
        .round(v-html="'Round: '+ parseInt(+round+1)")
            | Round {{ round }} 
        +house
        +house
        +house
    .game-board(:class='{ freeze: freeze }')
        +board
    .turn-indicator(v-if="gameMode === 'two'") Player {{ gamepiece }}'s Turn

</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState(['view', 'modal', 'correct', 'gamepiece', 'round', 'showStatus', 'freeze', 'gameMode']) },
    mounted() {
        // Add event listeners to all board squares
        const squares = document.querySelectorAll('.hitspot');
        squares.forEach(square => {
            square.addEventListener('click', (e) => {
                if (!this.$store.state.freeze) {
                    const squareGroup = e.currentTarget.closest('g[id]');
                    this.$store.commit('handleSelection', squareGroup);
                    this.$store.dispatch('audio/handleAudio', {
                        mode: 'play',
                        audioId: 'single_click',
                    })
                }
            });
            
        });
        
        this.$nextTick(() => {
            this.$store.commit('handleAnimate', 'board');
        });
        setTimeout(() => {
            this.$store.commit('toggleStatus', { val: true, time: 3000 });
        }, 2000);
    },
    methods: {
        handleAudio(mode, id) {
            this.$store.dispatch('audio/handleAudio', {
                mode: mode,
                audioId: id,
            })
        },
        
    }
}
</script>

<style lang='sass' scoped>
.game-module
    @include flex-center-fill
    flex-direction: column
    position: relative
    max-height: 85vh
    .tally
        display: grid
        grid-template-columns: 1fr .25fr .25fr .25fr
        @include glowy-grad-bg
        max-height: 8vh
        filter: none
        box-shadow: none
        border-bottom: 0.5rem solid $xm-white
        border-radius: 20px
        border-bottom-left-radius: 0
        border-bottom-right-radius: 0
        margin-bottom: -7px
        width: clamp(100px, 50%, 300px)
        background: $xm-white
        padding: 0.3rem .5rem 0rem .5rem
        z-index: 100
        .round
            @include x-font-bold
            color: $xm-primary
    .turn-indicator
        @include x-font-bold
        color: $xm-primary
        font-size: 2rem
        margin-top: 1rem
        padding: 0.5rem 2rem
        background: $xm-white
        border-radius: 20px
        box-shadow: 0 0 10px rgba(0,0,0,0.1)
        @include glowy-grad-bg
    .game-board
        @include flex-center-fill
        @include glowy-grad-bg
        background: white
        width: calc(100vw - 2rem)
        max-width: 750px
        max-height: 75vh
        aspect-ratio: 1
        z-index: 1
        border-radius: 80px
        transition: all 0.5s
        &.faded
            opacity: 0.25
            transition: all 0.5s
// #board, #path, #grad, span
//     max-width: 1280px
//     scale: 1.1
// #grad
//     width: 98%
//     height: 98%
//     z-index: -1
//     scale: 1.1
//

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .game-module
            margin-bottom: -5%

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .game-module
        margin: 2%
        justify-content: flex-start
        width: 92%
        margin: auto
        max-height: 65vh
        .game-board
            padding-bottom: 0
            max-height: 55vh
            width: 100%
        
    #board, #path
        width: 102%
        height: 102%
    #grad
        width: 100%
        height: 100%
    .tally

</style>
