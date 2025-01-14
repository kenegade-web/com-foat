<template lang="pug">
.title-module
    section
        .title-graphic
            img.bright-front(src="~/static/svg/AIPoweredAlt.svg")
            img.bright(src="~/static/svg/AIPoweredAlt.svg")
            img.glow(src="~/static/svg/AIPoweredAlt.svg")
            img.glow-bg(src="~/static/svg/AIPoweredAlt.svg")
    footer
        button.primary.fade-leave-active#begin(@click='startGame' v-if="!this.started" style="margin-top: -20vh" :class="{'fade-enter' :!this.showButton}") BEGIN
        button.primary(@click='handleTransition' v-else) GET STARTED
</template>

<script>
import { mapState, mapGetters } from "vuex";
export default {
  computed: { ...mapGetters({ data: "introData" }), ...mapState(["view", "freeze"]) },
  mounted() {
    this.$store.commit("handleAnimate", "setTitle");
    setTimeout(() => {
      this.showButton = true;
    }, 500);
  },
  data() {
    return {
      started: false,
      showButton: false,
    };
  },
  methods: {
    startGame() {
      this.$store.commit("handleAnimate", "titleIn");
      this.$nextTick(() => {
        setTimeout(() => {
          this.$store.dispatch("audio/handleAudio", {
            mode: "play",
            audioId: "super_ambiant",
          });
        }, 2000);
        this.$store.dispatch("audio/handleAudio", {
          mode: "play",
          audioId: "grow2",
        });
      });
      this.started = true;
    },
    handleTransition() {
      if (this.freeze !== true) {
        setTimeout(() => {
          this.$store.commit("handleVideo", {
            val: "play",
            video: "lightningTrans2.mp4",
            time: 900,
          });
        }, 100);
        this.$store.dispatch("audio/handleAudio", {
          mode: "play",
          audioId: "lightning1",
        });
      }
      this.$store.commit("handleFreeze", { val: true, time: 1000 });
    },
  },
};
</script>

<style lang="sass" scoped>
.title-module
    @include flex-center-fill
    justify-content: center
    max-width: 1200px
    flex-flow: column
    color: white
    z-index: 200
    margin-top: 15vh
    margin-bottom: 10vh
    section, footer
        position: relative
        display: flex
        flex-flow: column
        justify-content: center
        // justify-content: flex-start
        // text-align: left
        width: 70%
        margin-bottom: 10vh
        .title-graphic
            display: flex
            flex-flow: column
            justify-content: center
            align-items: center
            img
                //max-width: 840px
                position: relative
                z-index: 5
                &.glow
                    filter: blur(2px)
                    position: absolute
                    z-index: 10
                &.glow-bg
                    filter: blur(10px)
                    position: absolute
                &.bright
                    filter: brightness(1.5)
                &.bright-front
                    filter: brightness(1.7)
                    position: absolute
                    z-index: 15
                    opacity: 0.6
</style>
