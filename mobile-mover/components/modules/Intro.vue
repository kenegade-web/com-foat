<template lang='pug'>
.intro-module
    include ../../assets/pug/index
    #intro.intro.max-w-7xl.relative(v-if='!howto')
        header
            h1.mt-4.mb-0 Xfinity Mobile and Comcast Business Mobile present
        section.flex-col
            img#mtm.mtm(src="img/mc-logo.png")
            p.mb-8(v-html="data.howto.copy")
            //- p.text-3xl.my-3 Comcast employees can now save big with Xfinity Mobile.<br/>Plus, play this latest Xfinity Mobile game for a chance to win a great prize!
        footer
            button.primary(@click='handleView') {{data.button}}
    .howto.max-w-7xl.relative(v-else)
        header
            img.pt-4.mtm(src="img/mc-logo.png")
        section.flex(v-if='showForm')
            .bg-white.rounded-2xl.shadow.py-8.pr-4
                p Get Ready To Win Big!
                ul.font-normal.list-disc.text-2xl.text-left
                    li.ml-10.mb-4 Play the <strong>Mobile Mover</strong> game for your chance to win <strong>a great prize</strong>!
                    //- li.ml-10 Every Comcast employee wins with big new discounts on <strong>Xfinity Mobile</strong>!
            ModulesForm
        section.flex(v-else)
            .last-step.w-full
                p.title(v-html="data.howto.title")
                .button-wrap.flex
                  button.primary(@click='setGamepiece' data-piece="watch")
                    +watchButton
                    span Watch
                  button.primary(@click='setGamepiece' data-piece="phone")
                    +phoneButton
                    span Phone
                  button.primary(@click='setGamepiece' data-piece="tablet")
                    +tabletButton
                    span Tablet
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
            this.$store.commit('setGamepiece', event.currentTarget.dataset.piece)
      },
      handlePreview(event) {
          event.shiftKey ? this.$store.commit('handleGameLive', true) : null
        }
    },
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
        display: flex
        flex-direction: column
        background: transparentize($xm-white, 0.025)
        width: 100%
        height: 100%
        border-bottom: 5px #f6f5fa solid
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
                font-size: 1.75rem
                line-height: 1.5
                padding-top: 1rem
                color: $xm-primary
        footer
            button
                align-self: flex-end
                margin-bottom: 1.5rem
    .howto
        postion: relative
        display: flex
        flex-direction: column
        background: transparentize($xm-white, 0.025)
        width: 100%
        max-height: 98%
        border-bottom: 5px #f6f5fa solid
        border-radius: 20px
        z-index: 99
        header
            img.mtm
                max-width: 26%
                max-height: 15vh
                margin-top: 0.75rem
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
                        position: relative
                        height: auto
                        width: auto
                        aspect-ratio: 1/1
                        border-radius: 20px
                        svg
                          position: relative
                          max-height: 200px
                p
                    font-size: 1.7rem
                    font-weight: 400
                    line-height: 1.1
                    &.title
                        @include large-title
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
        .howto
            header
                img.mtm
                    max-width: 36%
                .accents
                    z-index: 1
                    &.left
                        top: 3%
                        left: 3%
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
        .intro
            header, section, footer
                z-index: 2
            header
                align-items: flex-start
                margin-top: 1rem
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
        .howto
            width: 100%
            height: 100%
            max-width: 95%
            max-height: 95%
            header
                height: 50%
                img.mtm
                    max-width: 88%
                    margin: 0 4% 0 8%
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
                    margin: 1.5rem 1.5rem 0 1.5rem
                    padding: 0.5rem 0.25rem 1.5rem 0.25rem
                    &.last-step
                        margin-left: 1.5rem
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
