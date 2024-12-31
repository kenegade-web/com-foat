<template lang="pug">
.main-screen
    header(:class="{'small': this.view !== 'intro'}")
        h1(v-html="data.header")
    section
        Intro(v-if='view === "intro"')
        HowTo(v-if='view === "howto"')
        Interstitial(v-if='view === "interstitial"')
        Game(v-if='view === "game" && round == 1')
        Game2(v-if='view === "game" && round == 2')
        Outro(v-if='view === "outro"')
    Background
</template>

<script>
import { mapState, mapGetters } from "vuex";
import { animations } from "../assets/gsap";
import { gsap } from "gsap";

export default {
  mixins: [animations],
  computed: {
    ...mapGetters({ data: "gameData" }),
    ...mapState(["view", "character", "animate", "freeze", "round", "reduceAnimations"]),
  },
  mounted() {
    // this.$store.commit("setCharacters");
    window.gsap = gsap;
    this.$nextTick(() => {
      this.charactersSet = true;
    });
  },
  data() {
    return {
      charactersSet: false,
      trans: false,
    };
  },
  methods: {
    handleView() {
      this.$store.commit("handleView");
    },
  },
  watch: {
    view(val) {
      if (val === "trans") {
        this.trans = true;
        // this.$nextTick(() => {
        //     setTimeout(() => {
        //         this.$store.commit('handleTimer')
        //     }, 500);
        // })
      } else {
        this.trans = false;
      }
    },
    animate(val) {
      if (val === "questionTransIn") {
        this.$nextTick(() => {
          this.questionTransIn();
        });
      }
      if (val === "introTrans") {
        this.$nextTick(() => {
          this.introTrans();
        });
      }
      if (val === "howToIn") {
        this.$nextTick(() => {
          this.howToIn();
        });
      }
      if (val === "gameTrans") {
        this.$nextTick(() => {
          this.gameTrans();
        });
      }
      if (val === "modalIn") {
        this.$nextTick(() => {
          this.modalIn();
        });
      }
      if (val === "modalClick") {
        this.$nextTick(() => {
          this.modalTrans();
        });
      }
      if (val === "interIn") {
        this.$nextTick(() => {
          this.interIn();
        });
      }
      if (val === "interOut") {
        this.$nextTick(() => {
          this.interOut();
        });
      }
      if (val === "outroIn") {
        this.$nextTick(() => {
          this.outroIn();
        });
      }
      if (val === "endButton") {
        this.$nextTick(() => {
          this.endButtonFade();
        });
      }
      if (val === "restart") {
        this.$nextTick(() => {
          this.newGame();
        });
      }
      setTimeout(() => this.$store.commit("handleAnimate", ""), 1000);
    },
  },
};
</script>

<style lang="sass" scoped>
.main-screen
    display: flex
    flex-direction: column
    background-size: cover
    overflow: hidden
    header
        // max-width: 800px
        margin: 0 auto
        flex-flow: column
        color: white
        transition: all 1s
        margin-top: 5vh
        z-index: 1
        h1
            @mixin x-font
            text-align: center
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
            font-size: 2.8rem
            line-height: 1
    section
        @include flex-center-absolute
        flex-direction: column
        overflow: hidden
        span
            @include overlay-box
            @include box-shadow
            z-index: 10000
            transition: all 1s
            &.shrink
                transform: scale(0)
            p
                color: lightgreen
        button
            color: white
            border-width: 1.5px
            &:hover
                background: white
                color: lightgreen
    footer
        min-height: 50px


// @media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
//     .main-screen
//         height: 100.25%
//         width: 100.25%
//         flex-flow: row
//         overflow-y: visible
//         section
//             &.right
//                 width: 100%
//                 height: 55vh
//                 left: 0
//                 top: 40vh
//             &.left
//                 width: 100%
//                 height: 60vh
//                 left: 0
//                 top: 0vh
// @media (max-height: 700px) and (orientation: landscape)
//     .main-screen
//             height: 100%
//             overflow-y: visible
//             section
//                 &.right
//                     width: 50%
//                     left: 50%
//                 &.left
//                     width: 60%
//                     left: 0
// @media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
//     .main-screen
//         height: 100.25%
//         section
//             &.right
//                 width: 50%
//                 left: 50%
//             &.left
//                 width: 60%
//                 left: 0
</style>
