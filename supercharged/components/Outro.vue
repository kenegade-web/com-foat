<template lang="pug">
.outro-module
    div#success(v-if="success")
        header
            h1 {{data.successHeader}}
            h2 {{data.successSubHeader}}
    div#fail(v-else)
        header
            h1 {{data.failHeader}}
            h2 {{data.failSubHeader}}
    section#outro
        p.mx-auto(v-html="data.copy")
        p.mx-auto(v-html="data.copy2")
    footer
        button.primary(v-if="!success" @click='handleRestart') {{data.buttonFail}}
</template>

<script>
import { mapState, mapGetters } from "vuex";
export default {
  computed: { ...mapGetters({ data: "outroData" }), ...mapState(["view", "success"]) },
  mounted() {
    this.$store.commit("handleAnimate", "outroIn");
    this.$store.commit("showActivateButton", false);
        if (this.success) {
            this.$store.dispatch("audio/handleAudio", { mode: "play", audioId: "endshine" });
        } 
        setTimeout(() => {
          this.$store.dispatch("audio/handleAudio", { mode: "stop", audioId: "super_ambiant" });
        }, 2000);
      
  },
  methods: {
    handleRestart() {
      this.$store.commit("handleRestart");
    },
  },
};
</script>

<style lang="sass" scoped>
.outro-module
    @include flex-center-fill
    justify-content: flex-start
    max-width: 800px
    flex-flow: column
    color: white
    z-index: 200
    header, section, footer
        display: flex
        flex-flow: column
        justify-content: center
        width: 100%
    #success
        header
            transition: all 1s
            margin: 25vh auto 0
            font-weight: 400
            transition: all 1s
            margin-bottom: 1rem
            text-shadow: 0 0 20px #fff, 0 0 10px #9C27B0, 0 0 40px #5A23B9, 0 0 20px #FF8F00, 0 0 50px #5A23B9, 0 0 60px #5A23B9, 0 0 30px #dd4af6
            h1
                @mixin x-font
                font-size: 6rem
                letter-spacing: -3px
    header
        h1
            // font-size: 3rem
            line-height: 3.5rem
            margin-bottom: 1rem
            transition: all 1s
        &.small
          h1
            font-size: 6rem
          h2
             font-size: 1.5rem
    section
        h2
            font-size: 1.75rem
            transition: all 1s
        h3
          font-size: 2.25rem
        p
            font-size: 1.5rem
            text-align: center
    footer
        z-index: 10
        width: 100%
        button
            margin: 5vh auto
            color: white
            border: 1.5px solid
            width: 40%
            border-radius: 17px
            font-size: 1.5rem
            font-weight: 400
            // margin-top: 35vh
            &:hover
                background: white
                color: $super-primary

@media (max-height: 700px) and (orientation: landscape)
    .outro-module
        header
            width: 100%
        section
            width: 100%
            p
                max-width: 90%
            ul
                max-width: 100%
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .outro-module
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
        section
            p
                max-width: 96%
        footer
            justify-content: center
            display: flex
            flex-flow: row
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .outro-module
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
@media only screen and (min-device-width: 1919px) and (min-device-height: 1079px) and (orientation: portrait)
    .outro-module
        margin-top: 1vh
        header
            width: 100%
        section
            width: 100%
            p
                max-width: 90%
            ul
                max-width: 100%

@media only screen and (min-device-width: 1919px) and (min-device-height: 1079px) and (orientation: portrait)
    .outro-module
        margin-top: 1vh
        header
            width: 100%
        section
            width: 100%
            p
                max-width: 90%
            ul
                max-width: 100%
</style>
