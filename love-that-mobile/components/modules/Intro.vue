<template lang='pug'>
.intro-module
    #intro.intro.max-w-7xl.relative(v-if='!howto')
        header
            h1.mt-4.mb-0 Xfinity Mobile Presents
        section.flex-col
            img#mtm.mtm.pb-5(src="img/ltm_logo.svg")
            p.max-w-4xl.text-4xl.mb-3 Test your Xfinity Mobile knowledge and you could earn some sweet rewards
        footer
            button.primary(@click='handleView') {{data.button}}
        .accents.absolute.left
            img(src="img/hearts-dots.png")
        .accents.absolute.right
            img(src="img/swirl-dots-heart.png")
    .howto.max-w-7xl.relative(v-else)
        header
            img.pt-4.mtm(src="img/ltm_logo_h.svg")
            .accents.absolute.left
                img(src="img/swirl-dots-heart.png")
        section.flex(v-if='showForm')
            div.bg-white.rounded-2xl.shadow.py-8.pr-4
                p You Could Be a Winner!
                ul.font-normal.list-disc.text-2xl.text-left
                    li.ml-10.mb-4 Play the <strong>Love That Mobile</strong> game for a chance to win <strong>50 Xchange points</strong>.
                    li.ml-10 Top 3 on the leaderboard will automatically win an <strong>XM Beach Prize Pack!</strong>!
            ModulesForm
        section.flex(v-else)
            div.bg-white.rounded-2xl.shadow.p-12.last-step
                p You're all set!
                p.mb-8 Remember, the clock is ticking, but it's most important to answer correctly!
                button.primary(@click='handleView') {{data.howto.button}}
        .accents.absolute.right
            img(src="img/hearts-dots.png")
        footer

</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ data: 'introData' }), ...mapState(['view', 'howto', 'showForm']) },
    methods: {
        handleView() {
            this.$store.commit('handleView')
        },
    },
}
</script>

<style lang='sass' scoped>
.intro-module
    @include flex-center-fill
    header, section, footer
        @include flex-center-fill
    .intro
        display: flex
        flex-direction: column
        background: transparentize($mtm-white, 0.025)
        width: 100%
        height: 100%
        max-width: 95%
        max-height: 95%
        border: 8px solid $mtm-primary
        border-left: 16px solid $mtm-primary
        border-right: 16px solid $mtm-primary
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
                margin-bottom: 5%
        .accents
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
        border: 8px solid $mtm-primary
        border-left: 16px solid $mtm-primary
        border-right: 16px solid $mtm-primary
        border-radius: 80px
        z-index: 99
        .accents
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
                max-width: 46%
            .accents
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
