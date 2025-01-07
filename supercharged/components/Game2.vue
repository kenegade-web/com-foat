<template lang="pug">
include ../assets/pug/seven
.game-module#game
    header.flex-col
        .timer
            span(v-html='`TIME ${timer}`')
        button(@click='activateAI', v-if="showActivateButton"  ) ACTIVATE AI
    section#puzzleContainer
        +svg-puzzle7Trap
        +svg-puzzle7SquareMed
        +svg-puzzle7TriSmall3
        +svg-puzzle7TriLarge1
        +svg-puzzle7TriMed
        +svg-puzzle7TriMed2
        +svg-puzzle7TriSmall1
        +svg-puzzle7TriLarge2
        +svg-puzzle7TriSmall2
        +svg-puzzle7TrapLg
        +svg-puzzle7SquareSM
        +svg-puzzle7SquareSM2
        +svg-puzzle7SquareLG
        +svg-puzzle7HexagonMD
        +svg-puzzle7HexagonSM
        +svg-puzzle7TrapSM
        +svg-puzzle7TrapWide
        +svg-puzzle7TrapWideLG
        +svg-puzzle7TrapWideThin
        +svg-puzzle7TrapTallThin
        +svg-puzzle7Circle
</template>

<script>
import { puzzleGame } from "../assets/gsap/puzzleGame";
import { mapState, mapGetters } from "vuex";
export default {
  mixins: [puzzleGame],
  computed: {
    ...mapGetters({ data: "introData", gameData: "round1Data" }),
    ...mapState(["view", "freeze", "round", "counter", "showActivateButton"]),
    timer() {
      return this.timeProcess(this.counter);
    },
  },
  mounted() {
    this.$store.commit("showActivateButton", true);
    this.$nextTick(() => {
      this.setBoxes();
      this.placePieces();
      window.addEventListener("resize", this.setBoxes);
      window.addEventListener("resize", this.placePieces);
    });
  },
  destroyed() {
    window.removeEventListener("resize", this.setBoxes);
    window.removeEventListener("resize", this.placePieces);
  },
  data() {
    return {
      selectedElement: false,
      showButton: true,
    };
  },
  watch: {
    counter(val) {
      if (val === 0) {
        this.$store.commit("handleAnimate", "modalIn");
        this.$store.commit("setPause");
      }
    },
  },
  methods: {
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
    activateAI() {
      this.$store.commit("handleVideo", {
        val: "play",
        video: "lightningTrans3.mp4",
        time: 900,
      });
      this.$store.dispatch("audio/handleAudio", {
        mode: "play",
        audioId: "lightning2",
      });
      this.$store.commit("handleAI");
      setTimeout(() => {
        this.$store.commit("showActivateButton", false);
      }, 200);
    },
  },
};
</script>

<style lang="sass" scoped>
.game-module
    // width: 100vw
    // height: 100%
    display: grid
    grid-template-rows: .5fr 7fr
    justify-content: center
    color: white
    z-index: 200
    header, section, footer
        display: flex
        flex-flow: column
        justify-content: center
        width: 100vw
        // justify-content: flex-start
        // text-align: left
    header
        flex-flow: row
        justify-content: center
        transition: all 1s
        margin-top: 2vh
        &.shown
          margin-top: -30px
        button
          width: 20%
          min-width: 250px
          padding: .5rem 2rem .2rem 2rem
        .timer
          @include x-font-light
          position: absolute
          right: 0
          top: 0
          width: 180px
          text-align: center
          font-size: 1.5rem
          margin-top: .5rem
          margin-right: 1rem
          background: #673ab74d
          padding: 7px 10px 0
          border-radius: 10px 0px
          border: 2px solid #e18eff
          box-shadow: 0 0 20px #fff, 0 0 30px #5A23B9, 0 0 20px #5A23B9, 0 0 10px #5A23B9, 0 0 5px #5A23B9, 0 0 20px #5A23B9, 0 0 10px #5A23B9
    section
        &#puzzleContainer
          width: 95vw
          aspect-ratio: 3/1.3
          margin: auto
          max-height: 82vh
        .puzzlePiece
            width: 7.2vw
            // max-height: 6.95vw
            // aspect-ratio: 1 / 1
            pointer-events: none
            position: absolute
            &.triLg
                width: 14.55vw
            &.half
                width: 3.65vw
            &.quarter
                width: 2vw
            &.double
                width: 14.55vw
            polygon
              pointer-events: fill
            path
              pointer-events: fill

@media (max-height: 700px) and (orientation: landscape)
    .game-module
        section
            .puzzlePiece
                width: 7.6vw
                pointer-events: none
                position: absolute
                &.triLg
                    width: 15.55vw
                &.half
                    width: 4vw
                &.quarter
                    width: 3vw
                &.double
                    width: 15.55vw
                polygon
                    pointer-events: fill
                path
                    pointer-events: fill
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
