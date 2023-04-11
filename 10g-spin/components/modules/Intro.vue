<template lang='pug'>
.intro-module.text-white
    #intro.intro.relative
        header
            h2.mt-4.mb-0.text-4xl.text-white {{data.header}}
            h1.text-12xl.text-white 10G Spin
        section.flex-col(v-if='!howto')
            p.max-w-4xl.text-4xl.mb-3(v-html="data.copy")
            footer
                button.primary(@click='handleView') {{data.button}}
        section(v-else)
            .how-to.flex.flex-col(v-if='showForm')
                ul.font-normal.list-disc.text-2xl.text-left
                    li.ml-10.mb-4 Play <strong>Xfinity 10G Spin</strong> for a chance to win a $10 gift card of your choice.
                    li.ml-10 Get the most right in the shortest time to earn the top spot on the Wall of Fame!
                ModulesForm
            .flex(v-else)
                div.text-white
                    p {{data.form.confirmation.header}}
                    p.mb-8 {{data.form.confirmation.copy}}
                    button.primary(@click='handleStart') {{data.form.confirmation.button}}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ data: 'introData' }), ...mapState(['view', 'howto', 'showForm']) },
    methods: {
        handleView() {
            this.$store.commit('handleView')
        },
        handleStart() {
            this.$store.commit('handleStart')
        },
    },
}
</script>

<style lang='sass' scoped>
.intro-module
    @include flex-left-fill
    header, section, footer
        // @include flex-fill
        flex-direction: column
        text-align: left
    .intro
        display: flex
        flex-direction: column
        // background: url(/img/chevron_wedge.png)
        // background-size: cover
        width: 100%
        height: 100%
        // max-width: 95%
        // max-height: 95%
        // border: 8px solid $spin-primary
        // border-left: 16px solid $spin-primary
        // border-right: 16px solid $spin-primary
        // border-radius: 80px
        z-index: 99
        section
            padding: 0.5rem
            max-width: 80%
            margin: 0 10%
            img.spin
                max-width: 62%
                max-height: 50vh
            .how-to
              div
                margin-left: 4%
                p
                    font-size: 1.7rem
                    font-weight: 400
                    line-height: 1.1
                    &:first-child
                        font-size: 2rem
                        color: #5c57a5
                        font-weight: bold
                        text-transform: uppercase
                        // background: lighten($spin-gray, 10%)
                        padding: 1rem 0 0.6rem 0
                        line-height: 1.25
                        margin-bottom: 1rem
        // footer
        //     button
    .howto
        postion: relative
        display: flex
        flex-direction: column

        width: 100%
        max-height: 98%
        border: 8px solid $spin-primary
        border-left: 16px solid $spin-primary
        border-right: 16px solid $spin-primary
        border-radius: 80px
        z-index: 99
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

        footer
            button
                align-self: flex-end
                margin-bottom: 4%

//


@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .intro-module
        .intro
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
        .howto
            header
                img.mtm
                    max-width: 36%
            section
                padding: 0
                max-width: 92%
                min-height: auto
                margin: 2.5% auto
                img.mtm
                    max-width: 78%
            footer
                height: auto
                button
                    height: 80px
                    margin-bottom: 2.5%
                    line-height: 1
                    font-size: 2rem

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .intro-module
        .intro
            section
                padding: 0
                max-width: 100%
                margin: 0
                img.mtm
                    max-width: 95%
                    margin-left: 5%
            footer
                button
                    align-self: center
                    margin-bottom: 0
                    max-width: 80%
                    height: 100px
                    line-height: 1
                    font-size: 2rem
        .howto
            width: 100%
            height: 100%
            max-width: 95%
            max-height: 95%
            header
                height: 50%
                img.mtm
                    max-width: 92%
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
                    margin-left: 0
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

</style>
