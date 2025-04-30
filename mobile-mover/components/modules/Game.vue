<template lang='pug'>
.game-module
    include ../../assets/pug/index
    ModulesQuestion(v-if='modal')
    .game-board(:class="{'faded': modal}")
        .tally(v-show='!modal' v-html='`${correct.length} / 15`')
        +board
        +path
        span(v-if='gamepiece === "tablet"')
          +tablet
        span(v-if='gamepiece === "watch"')
          +watch
        span(v-if='gamepiece === "phone"')
          +phone
        +grad

</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
  computed: { ...mapGetters({}), ...mapState(['view', 'modal', 'correct', 'gamepiece']) },
  methods: {
      handleAudio(mode, id) {
          this.$store.dispatch('audio/handleAudio', {
              mode: mode,
              audioId: id,
          })
      }
  }
}
</script>

<style lang='sass' scoped>
.game-module
    @include flex-center-fill
    position: relative
    .game-board
        @include flex-center-fill
        background: none
        width: 90%
        height: 100%
        max-height: 90%
        z-index: 1
        border-radius: 80px
        margin-top: 2vh
        transition: all 0.5s
        &.faded
            opacity: 0.05
            transition: all 0.5s
            // filter: blur(5px)
            // width: 96%
            // height: 100%
            // max-height: 98%
        .tally
            @mixin x-font-bold
            color: white
            font-size: 1.35rem
            line-height: 2.5rem
            text-transform: uppercase
            opacity: 0.35
            padding: 0.3rem 1.5rem .2rem 1.5rem
            background: $xm-primary
            border-radius: 20px
            position: absolute
            top: 2.5rem
            right: 3.75rem
    .game-path, .game-icons, .gamepiece, span
        position: absolute
        width: 100%
        height: 100%
#board, #path, #grad, span
    max-width: 1280px
    // scale: 1.1
#grad
    width: 98%
    height: 98%
    z-index: -1
    // scale: 1.1
//

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .game-module
            margin-bottom: -5%

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .game-module
        margin: 2%
        .game-board
            padding-bottom: 0
    #board, #path
        width: 102%
        height: 102%
    #grad
        width: 100%
        height: 100%
</style>
