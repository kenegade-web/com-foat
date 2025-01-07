<template lang="pug">
.interstitial-module
    div#success(v-if="success")
        header
            h1 {{data.successHeader}}
            h2 {{data.successSubHeader}}
    div#interstitial(v-else)
        header
            h2 {{data.header}}
        section
            p(v-html="data.copy")
        footer
            button.primary(@click='handleView') {{data.button}}
</template>

<script>
import { mapState, mapGetters } from "vuex";
export default {
  computed: {
    ...mapGetters({ data: "transData" }),
    ...mapState(["view", "freeze", "success"]),
  },
  mounted() {
    this.$store.commit("handleAnimate", "interIn");
  },
  methods: {
    handleView() {
      if (this.freeze !== true) {
        this.$store.commit("handleVideo", {
          val: "play",
          video: "lightningTrans2.mp4",
          time: 900,
        });
        this.$store.dispatch("audio/handleAudio", {
          mode: "play",
          audioId: "lightning1",
        });
        setTimeout(() => {
          //   this.$store.commit("handleAnimate", "interOut");

          this.$store.commit("handleView");
        }, 100);
      }
      this.$store.commit("handleFreeze", { val: true, time: 1000 });
    },
  },
};
</script>

<style lang="sass" scoped>
.interstitial-module
    @include flex-center-fill
    justify-content: flex-start
    max-width: 1200px
    flex-flow: column
    color: white
    z-index: 200
    transform: translateY(23vh)
    #success, #interstitial
        display: flex
        flex-flow: column
        justify-content: center
        align-items: center
        width: 70%
        header, section, footer
            display: flex
            flex-flow: column
            justify-content: center
        header
            h2
                font-size: 2.5rem
                font-weight: 400
                transition: all 1s
                margin-bottom: 1rem
            &.small
                h1
                    font-size: 6rem
                h2
                    font-size: 1.5rem
        footer
            width: 100%
            button
                margin-top: 6vh
                // margin: auto
                // color: white
                // border: 1.5px solid
                // border-radius: 10px
                // font-size: 1.5rem
                // font-weight: 400
                // width: 70%
                // &:hover
                //     background: white
                //     color: $super-primary
    #success
        header
            margin-top: 15vh
            font-weight: 400
            transition: all 1s
            margin-bottom: 1rem
            text-shadow: 0 0 20px #fff, 0 0 10px #9C27B0, 0 0 40px #5A23B9, 0 0 20px #FF8F00, 0 0 50px #5A23B9, 0 0 60px #5A23B9, 0 0 30px #dd4af6
            h1
                font-size: 6rem
                letter-spacing: -3px

    #intersitial
        header
            margin-top: initial
        section
            align-items: center
            h3
                font-size: 2.25rem
            p
                font-size: 1.5rem
                text-align: center

@media (max-height: 700px) and (orientation: landscape)
    .interstitial-module
        transform: translateY(15vh)

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .interstitial-module
        justify-content: flex-start
        padding: 2rem 0.5rem 0 1rem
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
                max-width: 96%
        footer
            justify-content: center
            display: flex
            flex-flow: row
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .interstitial-module
        header
            width: 100%
        section
            width: 100%
            p
                max-width: 90%
            ul
                max-width: 100%
</style>
