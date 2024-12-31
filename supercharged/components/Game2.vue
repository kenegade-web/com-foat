<template lang="pug">
include ../assets/pug/seven
.game-module#game
    header.flex-col
        .timer
            span(v-html='`TIME ${timer}`')
        button(@click='handleAI') Activate AI
    section.border#puzzleContainer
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
import { puzzle2 } from "../assets/gsap/puzzle2";
import { mapState, mapGetters } from "vuex";
export default {
  mixins: [puzzle2],
  computed: {
    ...mapGetters({ data: "introData", gameData: "round1Data" }),
    ...mapState(["view", "freeze", "round", "counter"]),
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
    modalClick() {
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
    handleAI() {
      this.$store.commit("handleAI");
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
            font-size: 1.5rem
            margin-top: 1rem
            margin-right: 2rem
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
          max-height: 650px
        .puzzle
            z-index: 2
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
        h3
          font-size: 2.25rem
        p
            font-size: 1.5rem
            text-align: center
        ul
            max-width: 600px
            list-style: disc
            font-size: 1.35rem
            line-height: 2rem
            margin-bottom: 1.5rem
            margin-left: 1rem
            li
              margin-bottom: 1.15rem
    .modal
      @include full-center
      z-index: 2000
      top: 0
      background: radial-gradient(#5126cca1, rgba(0, 0, 0, 0) 60%)
      backdrop-filter: blur(3px)
      .modal-content
        width: 50vw
        height: 50vh
        @include flex-center
        flex-direction: column

@media (max-height: 700px) and (orientation: landscape)
    .game-module
        scale: 0.9
        header
            width: 115%
        section
            width: 115%
            p
                max-width: 90%
            ul
                max-width: 100%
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
        section
            p
        footer
            justify-content: center
            display: flex
            flex-flow: row
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .game-module
        scale: 1
        margin-left: -5%
        header
            width: 100%
        section
            width: 100%
            p
                max-width: 90%
            ul
                max-width: 100%
</style>
