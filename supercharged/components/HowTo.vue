<template lang="pug">
.how-to-module#howTo
    header
        h2 {{data.subheader}}
    section
        .images
            img(src="@/static/svg/howto1.svg")
            img(src="@/static/svg/howto2.svg")
            img(src="@/static/svg/howto3.svg")
        p(v-html="data.copy")
    footer
        button.primary.sm(@click='handleStart') {{data.button}}
</template>

<script>
import { mapState, mapGetters } from "vuex";
export default {
  computed: { ...mapGetters({ data: "howToData" }), ...mapState(["view", "freeze"]) },
  mounted() {
    this.$store.commit("handleAnimate", "howToIn");
  },
  methods: {
    handleStart() {
      if (this.freeze !== true) {
        setTimeout(() => {
          this.$store.commit("handleVideo", {
            val: "play",
            video: "lightningTrans2.mp4",
            time: 900,
          });
          // this.$store.commit("handleStart");
        }, 100);
      }
      this.$store.commit("handleFreeze", { val: true, time: 1000 });
    },
  },
};
</script>

<style lang="sass" scoped>
.how-to-module
    @include flex-center-fill
    justify-content: flex-start
    max-width: 1200px
    flex-flow: column
    color: white
    z-index: 200
    transform: translateY(15vh)
    header, section, footer
        display: flex
        flex-flow: column
        justify-content: center
        align-items: center
        width: 80%
    header
        // margin-top: 5vh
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
    section
        h3
          font-size: 2.25rem
        p
            font-size: 1.5rem
            text-align: center
        .images
            display: flex
            justify-content: center
            img
                @apply w-1/3
                max-width: 275px
    footer
        button
            margin: auto
            color: white
            border: 1.5px solid
            width: 40%
            border-radius: 10px
            font-size: 1.5rem
            font-weight: 400
            margin-top: 8vh
            &:hover
                background: white
                color: $super-primary
@media (max-height: 700px) and (orientation: landscape)
    .how-to-module
        padding-top: 10vh
        header
            width: 115%
            h2
                display: none
        section
            width: 115%
            p
                max-width: 90%
            ul
                max-width: 100%
            .images
                justify-content: center
                img
                    max-width: 215px
                    margin: 0 2rem
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .how-to-module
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
    .how-to-module
        header
            width: 100%
        section
            width: 100%
            p
                max-width: 90%
            ul
                max-width: 100%
</style>
