<template lang="pug">
.intro-module
    include ../assets/pug/index
    .welcome(:class='{alt: intro}')
        header
            img.cb-logo(src="cb-flag-lockup.svg")
        section
            .modal(v-if='intro')
                header
                    img.cb-logo(src="QfG-logo.svg")
                section
                    span(v-html='data.copy')
                    span.mt-3(v-html='data.copy2')
                footer
                    //- button.red(@click='handleView') {{data.button}}
                    button.leaderboard.secondary(@click='showLeader') {{data.leaderboard}}
                    button.start.red(@click='handleView') {{data.button}}
            .option(v-if='!intro')
        footer
            img.cb-kn-logo(src="cb-kn-logo.png")
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    mounted() {
        // this.$store.commit('handleDev')
    },
    computed: {
        ...mapGetters({ data: 'introData' }),
        ...mapState(['view', 'intro']),
        link() {
            return 'https://renegadecommunications.com?utm_source=snowball-fight&utm_medium=game&utm_campaign=biggame'
        },
    },
    methods: {
        handleView() {
            this.$store.commit('handleView')
            this.$store.commit('handleFreeze', { val: true, time: 1500 })
        },
        showLeader() {
            this.$store.commit('handleFreeze', { val: true, time: 1500 })
            this.$store.commit('showLeaderboard')
        },
    },
}
</script>

<style lang="sass" scoped>
.intro-module
    display: flex
    justify-content: center
    width: 100%
    z-index: 1
    // @include max
    .welcome
        position: relative
        display: grid
        grid-template-rows: 1fr 4fr 0.5fr
        width: 100%
        height: 100vh
        header, section, footer
            @include flex-center
        header
            position: relative
            min-height: 110px
            background: linear-gradient(180deg, #0000008a, transparent)
            a
                width: 100%
                max-width: 600px
                z-index: 2
            .cb-logo
                width: 30%
                min-width: 300px
                max-width: 350px
                position: absolute
        section
            position: relative
            h1
                font-family: 'sporty-pro', sans-serif
                font-size: 2.85rem
                letter-spacing: 3px
                font-weight: 500
                color: $fb-white
                text-shadow: 4px -4px 0 rgb(0 0 0 / 0.15), 4px 4px 0 rgb(0 0 0 / 0.15), -4px 4px 0 rgb(0 0 0 / 0.15), -4px -4px 0 rgb(0 0 0 / 0.15)
                line-height: 1.15
                margin: -1rem 0 2rem 0
                opacity: 1 //

            .modal
                display: grid
                grid-template-rows: 0.5fr auto 1.5fr
                width: 100%
                height: auto
                color: $cb-white
                opacity: 1 //
                // translate: 0 50% //
                background: $cb-dark

                header, section, footer
                    @include flex-center
                    // padding: 0 5%
                header
                    @include x-font
                    font-size: 2.25rem
                    line-height: 1.15
                section
                    @include max
                    @include x-font
                    font-size: 1.4rem
                    font-weight: 300
                    margin: auto
                    span
                        line-height: 1.35
                        span
                            display: block
                footer
                    button
                        max-width: 350px
            .option
                width: 100%
                display: flex
                align-self: flex-end
                justify-content: center
                z-index: 2
                button
                    max-width: 325px
                    height: 60px
                    margin: 2rem 1rem 0 1rem
        &.alt
            grid-template-rows: 0.5fr auto 0.5fr
            header
                a
                    pointer-events: none
            section
                flex-flow: column
        footer
            .cb-kn-logo
                width: 250px
                align-self: flex-end
                margin-bottom: 1rem
                pointer-events: none

// @media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
//     .intro-module
//         .welcome
//             grid-template-rows: 1fr 4.5fr 1fr
//             &.alt
//                 grid-template-rows: 0.5fr 1fr 1fr
//                 .modal
//                     grid-template-rows: 0.5fr 3.5fr 1fr
//             header
//                 align-items: flex-start
//                 a
//                     max-width: 100%
//                 .ren-logo
//                     max-width: 100%
//                     top: 0
//                     height: auto
//             section
//                 align-items: center
//                 h1
//                     width: 92%
//                     line-height: 1
//                     font-size: 3.5rem
//                 .fb-logo
//                     width: 100%
//                     margin-bottom: 0
//                 .option
//                     flex-flow: column
//                     button
//                         max-width: 80%
//                         height: 90px
//                 .modal
//                     grid-template-rows: auto
//                     width: 92%
//                     background-image: url(~static/bg-modal-left.svg), url(~static/bg-modal-right.svg)
//                     background-position: top left
//                     header
//                         h1
//                             font-size: 2.2rem
//                             max-width: 80%
//                     section
//                         p
//                             font-size: 2.2rem
//                             line-height: 2.8rem
//                         span
//                             font-size: 2rem
//                     footer
//                         padding-bottom: 2rem
//                         button
//                             align-items: center
//                             height: 90px
//                             max-width: 98%
//                             font-size: 2rem
//                 button
//                     align-self: center
//                     height: 90px
//                     max-width: 70%
//                     font-size: 2rem
</style>
