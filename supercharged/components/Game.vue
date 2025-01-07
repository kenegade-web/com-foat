<template lang="pug">
include ../assets/pug/seven
include ../assets/pug/four
.game-module#game
    .modal
        .modal-content(v-if='round1Trans')
            h1(v-html="gameData.header")
            p.mb-4(v-html="gameData.copy")
            p.mb-8(v-html="gameData.copy2")
            button(@click='modalClick') ACTIVATE AI
        .modal-content(v-else)
            h2(v-html="gameData.headerAlt")
            //- p.mb-4(v-html="gameData.copy")
            //- p.mb-8(v-html="gameData.copy2")
            //- button(@click='modalClick') Activate AI
    header
        .timer
            span(v-html='`TIME LEFT ${timer}`' v-if='this.showTimer')
            span( v-else) KEEP GOING! 
    section#puzzleContainer
        +svg-puzzle4TriLarge
        +svg-puzzle4TriLarge2
        +svg-puzzle4Rect
        +svg-puzzle4Trap
        +svg-puzzle4Trap2
        +svg-puzzle4TriMed1
        +svg-puzzle4TriMed2
        +svg-puzzle4TriMed3
</template>

<script>
import { puzzleGame } from "../assets/gsap/puzzleGame";
import { mapState, mapGetters } from "vuex";
export default {
  mixins: [puzzleGame],
  computed: {
    ...mapGetters({ data: "introData", gameData: "round1Data" }),
    ...mapState(["view", "freeze", "round", "counter", "round1Trans"]),
    timer() {
      return this.timeProcess(this.counter);
    },
  },
  mounted() {
    this.$nextTick(() => {
      this.setBoxes();
      this.placePieces();
      window.addEventListener("resize", this.setBoxes);
      window.addEventListener("resize", this.placePieces);
    });
  },
  data() {
    return {
      selectedElement: false,
      showTimer: true,
    };
  },
  watch: {
    counter(val) {
      if (val === 0 && this.round1Trans) {
        this.$store.commit("handleAnimate", "modalIn");
        this.$store.commit("setPause");
        this.$store.dispatch("audio/handleAudio", {
          mode: "play",
          audioId: "modalIn",
        });
      } else if (val === 0) {
        this.$store.commit("setPause");
        this.showTimer = false;
      }
    },
  },
  methods: {
    modalClick() {
      this.$store.commit("handleVideo", {
        val: "play",
        video: "lightningTrans3.mp4",
        time: 1200,
      });
      this.$store.dispatch("audio/handleAudio", {
        mode: "play",
        audioId: "lightning2",
      });
      this.$store.commit("handleAnimate", "modalClick");
      // this.$store.commit("handleAI");
    },
    setBoxes() {
      let targetBox = document.querySelector(".targetBox");
      let targetBoxPosition = targetBox.getBoundingClientRect();
      this.$store.commit("handleTarget", targetBoxPosition);
      let containerBox = document.querySelector("#puzzleContainer");
      let containerBoxPosition = containerBox.getBoundingClientRect();
      this.$store.commit("handleContainer", containerBoxPosition);
    },
    placePieces() {
      this.$store.commit("placePieces");
    },
    timeProcess(time) {
      const minutes = Math.floor(time / 60);
      let seconds = time - minutes * 60;
      function str_pad_left(string, pad, length) {
        return (new Array(length + 1).join(pad) + string).slice(-length);
      }

      return str_pad_left(minutes, "0", 2) + ":" + str_pad_left(seconds, "0", 2);
    },
  },
};
</script>

<style lang="sass" scoped>
.game-module
    width: 100vw
    // height: 100%
    display: grid
    grid-template-rows: 1fr 7fr
    justify-content: center
    color: white
    z-index: 200
    header, section, footer
        display: flex
        flex-flow: column
        justify-content: center
        width: 100vw
    header
        flex-flow: row
        justify-content: space-evenly
        transition: all 1s
        margin-top: 2vh
        h1
            @mixin x-font
            font-size: 4rem
            line-height: 3.5rem
            margin-bottom: 1rem
            transition: all 1s
        h2
            font-size: 2rem
            font-weight: 400
            margin-bottom: -1rem
            transition: all 1s
        &.small
          h1
            font-size: 6rem
          h2
             font-size: 1.5rem
        .timer
          @include x-font-light
          width: 220px
          text-align: center
          position: absolute
          font-size: 1.5rem
          margin-top: .5rem
          margin-right: 1rem
          right: 0
          top: 0
          background: #673ab74d
          padding: 7px 10px 0
          border-radius: 10px 0px
          border: 2px solid #e18eff
          box-shadow: 0 0 20px #fff, 0 0 30px #5A23B9, 0 0 20px #5A23B9, 0 0 10px #5A23B9, 0 0 5px #5A23B9, 0 0 20px #5A23B9, 0 0 10px #5A23B9
    section
        #puzzleMap
            position: absolute
            z-index: 1
            justify-content: center
            align-items: center
            width: 100%
            height: 100%
            max-width: 315px
        &#puzzleContainer
          width: 95vw
          aspect-ratio: 3/1.3
          margin: auto
          max-height: 82vh
        .puzzle
            z-index: 2
        .puzzlePiece
            width: 19.35vw
            max-height: 19.35vw
            // aspect-ratio: 1 / 1
            pointer-events: none
            position: absolute
            &.half
                width: 9.75vw
            polygon
              pointer-events: fill
            path
              pointer-events: fill
        h3
          font-size: 2.25rem
        p
            font-size: 1.5rem
            text-align: center
    .modal
      @include full-center
      z-index: 2000
      top: 0
      background: radial-gradient(#1a035dde 25%, rgba(0, 0, 0, 0) 70%)
      backdrop-filter: blur(3px)
      .modal-content
        width: 50vw
        height: 50vh
        @include flex-center
        flex-direction: column

@media (max-height: 700px) and (orientation: landscape)
    .game-module
        // scale: 0.9
        header
            width: 115%
        section
            width: 115%
            p
                max-width: 90%
            ul
                max-width: 100%
        .modal
          .modal-content
            width: 70vw
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .game-module
        scale: 1
        justify-content: flex-start
        padding: 2rem 0.5rem 0 1rem
        .character-art
            margin-left:-30%
        header
            margin-top: 1vh
            margin-bottom: 4vh
            h1
                font-size: 6rem
                text-align: center
                line-height: 5rem
                margin-bottom: 2rem
        footer
            justify-content: center
            display: flex
            flex-flow: row
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .game-module
        header
            width: 100%
        section
            width: 100%
            p
                max-width: 90%
            ul
                max-width: 100%
</style>
