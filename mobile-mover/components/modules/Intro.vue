<template lang='pug'>
.intro-module
    include ../../assets/pug/index
    #intro.intro.max-w-7xl.relative(v-if='!howto')
        header
            h1.mt-4.mb-6 Xfinity Mobile and Comcast Business Mobile present
        section.flex-col
            img#mtm.mtm(src="img/mc-logo.png")
            //- p.mb-8(v-html="data.selection.copy")
            div.py-2(v-if='showForm')
              p.mb-4.px-8(class="w-10/12 mx-auto") Play the <strong>Mobile Challenge</strong> game for your chance to win <strong>a great prize</strong>!
                //- p Get Ready To Win Big!
                    //- li.ml-10 Every Comcast employee wins with big new discounts on <strong>Xfinity Mobile</strong>!
              ModulesForm
            //- p.text-3xl.my-3 Comcast employees can now save big with Xfinity Mobile.<br/>Plus, play this latest Xfinity Mobile game for a chance to win a great prize!
        footer(v-if='!showForm')
            button.primary(@click='handleView') {{data.button}}
    .selection.max-w-7xl.relative(v-else)
        header
            img.pl-3.mt-4.mtm(src="img/mc-logo.png")
        section.flex
            .last-step.w-full
                p.title(v-html="data.selection.title")
                .button-wrap.flex.mx-auto
                  button.primary(@click='setGamepiece' data-piece="phone")
                    +phoneButton
                    span Phone
                  button.primary(@click='setGamepiece' data-piece="tablet")
                    +tabletButton
                    span Tablet
                  button.primary(@click='setGamepiece' data-piece="watch")
                    +watchButton
                    span Watch
                //- p.mt-8 HINT: Answering quickly is good, but answering correctly is better.
        footer
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
  computed: { ...mapGetters({ data: 'introData' }), ...mapState(['view', 'howto', 'showForm', 'gameLive', 'isYammer']) },
  methods: {
    handleView() {
      this.$store.commit('handleView')
    },
    setGamepiece(event) {
      this.$store.dispatch("audio/handleAudio", { mode: "play", audioId: "button_click" })
      this.$store.commit('setGamepiece', event.currentTarget.dataset.piece)
    },
    handlePreview(event) {
      event.shiftKey ? this.$store.commit('handleGameLive', true) : null
    }
  },
  watch: {
    howto(){
      if (this.selection) {
        this.$store.commit('handleAnimate', 'buttons')
      }
    }
  }
}
</script>

<style lang='sass' scoped>
.intro-module
    @include flex-center-fill
    width: 96%
    height: 100%
    header, section, footer
        @include flex-center-fill
    .intro
        @include glowy-grad-bg
        display: flex
        flex-direction: column
        width: 100%
        height: 100%
        // border-bottom: 5px #f6f5fa solid
        border-radius: 20px
        z-index: 99
        section
            padding: 0.5rem
            max-width: 80%
            margin: 0 10%
            img.mtm
                max-width: 82%
                max-height: 35vh
            p
                font-weight: 400
                font-size: 1.7rem
                line-height: 1.5
                padding-top: 1rem
                color: $xm-primary
        footer
            button
                align-self: flex-end
                margin-bottom: 1.5rem
    .selection
        postion: relative
        display: flex
        flex-direction: column
        @include glowy-grad-bg
        width: 100%
        max-height: 98%
        // border-bottom: 5px #f6f5fa solid
        border-radius: 20px
        z-index: 99
        header
            img.mtm
                max-width: 26%
                max-height: 15vh
        section
            padding: 0.5rem
            max-width: 98%
            margin: 0 auto
            min-height: 420px
            z-index: 10
            position: relative
            img.board
              border: 14px double #ffffff
              box-shadow: 0 0 10px #b0b0b0
              max-width: 32%
              margin-right: 4%
            div
                &.last-step
                    .button-wrap
                      justify-content: space-evenly

                      button
                        background: url(~/static/img/mobile-challenge-grad.png)
                        background-size: cover
                        position: relative
                        height: auto
                        width: auto
                        border-radius: 15px
                        transition: background 0.3s ease-in-out
                        min-height: 190px
                        svg
                          position: relative
                          max-height: 200px
                        &:hover
                          transition: background 0.3s ease-in-out
                          background: linear-gradient(45deg, $xm-white 10%, $xm-gray 40%, $xm-gray 60%, $xm-white 98%)
                          box-shadow: 0 0 19px #5a23b9
                          // border: 7px solid #CECBEF
                          // filter: drop-shadow(0 0 19px #5a23b9)
                          color: $xm-primary
                        span
                          display: block
                p
                    font-size: 1.7rem
                    font-weight: 400
                    line-height: 1.1
                    &.title
                        // @include large-title
                        @include x-font
                        margin: 10px auto 0rem
                        font-size: max(2rem,min(3vw,4rem))
                        letter-spacing: -2px
                        color: #303030
                        font-weight: normal
        footer
            button
                align-self: flex-end
                margin-bottom: 4%

//


@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .intro-module
        .intro
            header, section, footer
                z-index: 2
            header
                max-height: 50px
            section
                padding: 0.5rem
                max-width: 70%
                margin: 0 auto
                img.mtm
                    max-width: 78%
            footer
                button
                    height: 80px
                    margin-bottom: 5%
                    line-height: 1
                    font-size: 2rem
            .accents
                z-index: 1
        .selection
            header
                img.mtm
                    max-width: 36%
            section
                padding: 0
                max-width: 94%
                min-height: auto
                margin: 2.5% auto
                div
                    margin: 0
                    padding-left: 1rem
                img.mtm
                    max-width: 78%
            footer
                height: auto
                button
                    height: 80px
                    margin-bottom: 2.5%
                    line-height: 1
                    font-size: 2rem
            .accents
                z-index: 1
                &.right
                    bottom: 3%
                    right: 2%

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .intro-module
        height: auto
        min-height: 630px
        .intro
            header, section, footer
                z-index: 2
            header
                align-items: flex-start
                margin-top: 1rem
                height: 10%
            section
                padding: 0
                max-width: 100%
                margin: 0
                p
                    padding: 1rem 0.5rem 0 0.5rem
                img.mtm
                    max-width: 88%
                    margin: 0 5% 0 7%
            footer
                button
                    align-self: center
                    margin-bottom: 0
                    max-width: 80%
                    height: 100px
                    line-height: 1
                    font-size: 2rem
            .accents
                z-index: 1
        .selection
            width: 100%
            height: 100%
            max-width: 95%
            max-height: 95%
            header
                height: 50%
                img.mtm
                    max-width: 75%
                    margin: 4% 4% 0 4%
                    z-index: 2
                .accents
                    z-index: 1
                    &.left
                        top: 1%
                        left: 1%
            section
                flex-flow: row wrap
                padding: 0
                max-width: 100%
                margin: 0
                min-height: 420px
                img.board
                    border: 14px double #ffffff
                    box-shadow: 0 0 10px #b0b0b0
                    width: 76%
                    max-width: 100%
                    margin-right: 0
                    margin-bottom: 7.5%
                div
                    margin: 1.5rem 0
                    padding: 0.5rem 0.25rem 1.5rem 0.25rem
                    &.last-step
                        svg
                          margin-bottom: -15px
                          margin-top: -15px
                    p
                        font-size: 1.7rem
                        font-weight: 400
                        line-height: 1.1
                        &:last-child
                            max-width: 95%
                            margin: 0 auto
                            padding: 0
            footer
                button
                    max-width: 80%
                    height: 100px
                    margin-bottom: 7.5%
                    line-height: 1
                    font-size: 2rem
            .accents
                z-index: 1
                &.right
                    bottom: 7%
                    right: 2%

</style>
