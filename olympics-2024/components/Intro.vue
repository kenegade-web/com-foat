<template lang="pug">
.intro-module
    include ../assets/pug/index
    .welcome(:class='{alt: intro}')
        header
            a(:href='link' target='_blank') 
                +logo
        section
            h1(v-if='intro' v-html='data.title')
            .modal(v-if='intro')
                header
                section
                    span(v-html='data.copy')
                footer
                    button.primary(@click='handleView') {{data.button}}
            .option(v-if='!intro')
                button.start.primary(@click='handleView') {{data.start}}
                button.leaderboard.secondary(@click='showLeader') {{data.leaderboard}}
            img.fb-logo(src="fb-logo.svg")
        footer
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
    @include max
    .welcome
        display: grid
        grid-template-rows: 1fr 4fr 0.5fr
        width: 100%
        height: 100vh
        header, section, footer
            @include flex-center
        header
            position: relative
            min-height: 110px
            a
                width: 100%
                max-width: 600px
                z-index: 2
            .ren-logo
                width: 100%
                max-width: 600px
                top: -13px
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
                opacity: 0 //
            .fb-logo
                width: 44%
                position: absolute
                display: flex
                align-self: flex-start
                pointer-events: none
            .modal
                display: grid
                grid-template-rows: 0.5fr auto 1.5fr
                width: 80%
                height: auto
                border-radius: 2px
                border: 4px solid
                color: $fb-white
                opacity: 0 //
                // translate: 0 50% //
                background: rgb(16 58 36 / 65%)
                background-image: url(~static/bg-modal-top.svg), url(~static/bg-modal-btm.svg)
                background-size: 100%
                background-position: top, bottom
                background-repeat: no-repeat
                header, section, footer
                    @include flex-center
                    padding: 0 5%
                header
                    @include x-font
                    font-size: 2.25rem
                    padding-top: 25px
                    line-height: 1.15
                section
                    @include x-font
                    span
                        font-size: 1.65rem
                        font-weight: 700
                        letter-spacing: 1px
                        line-height: 1.35
                        text-shadow: 0 0 30px rgb(0 34 17 / 80%)
                        span
                            display: block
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
