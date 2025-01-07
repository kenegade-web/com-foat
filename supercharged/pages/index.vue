<template lang="pug">
.main-screen(:class="this.view")
    header(v-if="this.view !== 'title' && !showActivateButton" :class="{'small': this.view !== 'intro', 'game' : this.view === 'game'}")
        h1(v-html="data.header")
    section
        Video(:key='videoFile')
        TitleComp(v-if='view === "title"')
        Intro(v-if='view === "intro"')
        HowTo(v-if='view === "howto"')
        Interstitial(v-if='view === "interstitial"')
        Game(v-if='view === "game" && round == 1')
        Game2(v-if='view === "game" && round == 2')
        Outro(v-if='view === "outro"')
    Background
    Audio
</template>

<script>
import { mapState, mapGetters } from "vuex";
import { animations } from "../assets/gsap";
import { gsap } from "gsap";

export default {
  mixins: [animations],
  computed: {
    ...mapGetters({ data: "gameData" }),
    ...mapState([
      "view",
      "character",
      "animate",
      "freeze",
      "round",
      "reduceAnimations",
      "showActivateButton",
      "videoFile",
    ]),
  },
  mounted() {
    // this.$store.commit("setCharacters");
    window.gsap = gsap;
    this.$nextTick(() => {
      this.$store.commit("preloadVideos", [
        "lightningTrans.mp4",
        "lightningTrans2.mp4",
        "lightningTrans3.mp4",
        "superlogo.mp4",
      ]);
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
      if (val === "setTitle") {
        this.$nextTick(() => {
          this.setTitle();
        });
      }
      if (val === "titleIn") {
        this.$nextTick(() => {
          this.titleIn();
        });
      }
      if (val === "introIn") {
        this.$nextTick(() => {
          this.introIn();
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
        h1, span
            @include x-font-bold
            text-align: center
            // font-size: clamp(1rem, 10vw, 10rem)
            line-height: 3.5rem
            transition: all 1s
            letter-spacing: -4px
            margin-bottom: 10vh
            text-shadow: 0 0 20px #fff, 0 0 30px $super-primary, 0 0 40px $super-primary, 0 0 50px $super-primary, 0 0 60px $super-primary, 0 0 70px $super-primary, 0 0 80px $super-primary
        span
            position: absolute
        h2
            font-size: 2rem
            font-weight: 400
            margin-bottom: -1rem
            transition: all 1s
        &.small
          h1
            font-size: 2.8rem
            line-height: 1
            letter-spacing: -3px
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

@media only screen and (max-height: 700px) and (orientation: landscape)
    .main-screen
      header
          margin-left: 2%
          margin-top: 4vh
          &.small
            h1
              font-size: 1.9vw
              letter-spacing: initial
      &.intro,
      &.howto,
      &.interstitial
        header
          margin-top: 2vh
          margin-left: auto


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
@media only screen and (min-device-width: 320px) and (max-width: 1350px)
    .main-screen
        header
            margin-left: 2%
            margin-top: 2vh
            &.small
              h1
                font-size: 3vw
                letter-spacing: initial
        &.outro,
        &.interstitial
          header
            margin-top: 2vh
            margin-left: auto
            h1
              margin-bottom: 2vh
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
