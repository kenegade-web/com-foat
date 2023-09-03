<template lang='pug'>
.intro-module
    #intro.intro.max-w-7xl.relative(v-if='!howto')
        header
            h1.mt-4.mb-0 Xfinity Mobile Presents
        section.flex-col
            img#mtm.mtm.pb-5(src="img/mm-logo.svg" @click='handlePreview')
            p(v-if='gameLive').text-3xl.my-3 Comcast employees can now save big with Xfinity Mobile.<br/>Plus, play this latest Xfinity Mobile game for a chance to win a great prize!
            p(v-else-if='isYammer && !gameLive' class="lg:w-3/4 text-4xl mt-12 leading-normal") Get ready to <i>'MOVE'</i> on September 4th and play for your chance to win a great prize!
            p(v-else class="lg:w-3/4 text-4xl mt-12 leading-normal") Come back on September 14th and play for your next chance to win a great prize!   COMING SOON!
        footer
            button.primary(@click='handleView' v-if='gameLive') {{data.button}}
        .accents.absolute.left
            img(src="img/hearts-dots.png")
        .accents.absolute.right
            img(src="img/swirl-dots-heart.png")
    .howto.max-w-7xl.relative(v-else)
        header
            img.pt-4.mtm(src="img/mm-logo.svg")
            .accents.absolute.left
                img(src="img/swirl-dots-heart.png")
        section.flex(v-if='showForm')
            div.bg-white.rounded-2xl.shadow.py-8.pr-4
                p Get Ready To Win Big!
                ul.font-normal.list-disc.text-2xl.text-left
                    li.ml-10.mb-4 Play the <strong>Mobile Mover</strong> game for your chance to win <strong>a great prize</strong>!
                    //- li.ml-10 Every Comcast employee wins with big new discounts on <strong>Xfinity Mobile</strong>!
            ModulesForm
        section.flex(v-else)
            div.bg-white.rounded-2xl.shadow.p-12.last-step
                p ALL SET!
                p.mb-8 HINT: Answering quickly is good, but answering correctly is better.
                button.primary(@click='handleView') {{data.howto.button}}
        .accents.absolute.right
            img(src="img/hearts-dots.png")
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
        background: transparentize($mtm-white, 0.025)
        width: 100%
        height: 100%
        // border: 8px solid $mtm-primary
        // border-left: 16px solid $mtm-primary
        // border-right: 16px solid $mtm-primary
        border-radius: 80px
        z-index: 99
        section
            padding: 0.5rem
            max-width: 80%
            margin: 0 10%
            img.mtm
                max-width: 62%
                max-height: 50vh
        footer
            button
                align-self: flex-end
                margin-bottom: 1.5rem
                &.primary
                    background: #672375
                    border: 3px solid #230954
                    &:hover
                        background: #7C2A8D
        .accents
            display: none
            &.left
                top: 10%
                left: 11%
            &.right
                top: 40%
                right: 5%
            img
                max-width: 200px
    .howto
        postion: relative
        display: flex
        flex-direction: column
        background: transparentize($mtm-white, 0.025)
        width: 100%
        max-height: 98%
        // border: 8px solid $mtm-primary
        // border-left: 16px solid $mtm-primary
        // border-right: 16px solid $mtm-primary
        border-radius: 80px
        z-index: 99
        .accents
            display: none
            z-index: 1
            &.left
                top: 10%
                left: 11%
            &.right
                bottom: 10%
                right: 5%
            img
                max-width: 150px
        header
            img.mtm
                max-width: 26%
                margin-top: 0.75rem
            .accents
                display: none
                z-index: 1
                &.left
                    top: 10%
                    left: 11%
                &.right
                    bottom: 10%
                    right: 5%
                img
                    max-width: 150px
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
                margin-left: 4%
                &.last-step
                    margin-left: 0
                p
                    font-size: 1.7rem
                    font-weight: 400
                    line-height: 1.1
                    &:first-child
                        font-size: 2rem
                        color: #5c57a5
                        font-weight: bold
                        text-transform: uppercase
                        // background: lighten($mtm-gray, 10%)
                        padding: 1rem 0 0.6rem 0
                        line-height: 1.25
                        margin-bottom: 1rem
            button
                align-self: flex-end
                margin-bottom: 1.5rem
                &.primary
                    background: #672375
                    border: 3px solid #230954
                    &:hover
                        background: #7C2A8D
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
