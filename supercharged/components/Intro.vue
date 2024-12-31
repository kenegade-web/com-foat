<template lang="pug">
.intro-module#intro
    header
        h2 {{data.subheader}}
    section
        p(v-html="data.copy")
    footer
        button.primary.sm(@click='handleHowTo') {{data.button}}
</template>

<script>
import { mapState, mapGetters } from "vuex";
export default {
  computed: { ...mapGetters({ data: "introData" }), ...mapState(["view", "freeze"]) },
  mounted() {
    this.$store.commit("handleAnimate", "charactersIn");
  },
  methods: {
    handleHowTo() {
      if (this.freeze !== true) {
        setTimeout(() => {
          this.$store.commit("handleHowTo");
        }, 100);
      }
      this.$store.commit("handleFreeze", { val: true, time: 1000 });
    },
  },
};
</script>

<style lang="sass" scoped>
.intro-module
    @include flex-center-fill
    justify-content: center
    max-width: 1200px
    flex-flow: column
    color: white
    z-index: 200
    header, section, footer
        display: flex
        flex-flow: column
        justify-content: center
        // justify-content: flex-start
        // text-align: left
        width: 70%
    header
        h1
            @mixin x-font
            font-size: 4rem
            line-height: 3.5rem
            margin-bottom: 1rem
            transition: all 1s
        h2
            font-size: 2rem
            font-weight: 400
            transition: all 1s
            margin-bottom: 1rem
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
        ul
            max-width: 600px
            list-style: disc
            font-size: 1.35rem
            line-height: 2rem
            margin-bottom: 1.5rem
            margin-left: 1rem
            li
              margin-bottom: 1.15rem
    footer
        button
            margin: auto
            color: white
            border: 1.5px solid
            width: 40%
            border-radius: 10px
            font-size: 1.5rem
            font-weight: 400
            margin-top: 4vh
            &:hover
              background: white
              color: lightgreen
@media (max-height: 700px) and (orientation: landscape)
    .intro-module
        scale: 0.9
        header
            width: 115%
        section
            width: 115%
            p
                max-width: 90%
            ul
                max-width: 100%
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .intro-module
        scale: 1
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
    .intro-module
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
