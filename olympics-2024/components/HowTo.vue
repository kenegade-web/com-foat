<template lang="pug">
.howto-module
    include ../assets/pug/index
    .welcome(v-if='!howto')
        header
        section
            h1(v-html='data.title')
            .modal
                header
                section
                    .details
                        img(:src='data.image1')
                    .copy
                        p(v-html='data.copy1')
                        p(v-html='data.copy2')
                footer
                    p(v-html='data.copy')
                    button.primary(@click='handleView') Start 1st Quarter
    .welcome(v-if='howto')
        header
        section
            h1(v-html='data.title2')
            .modal
                header
                section
                    .details
                        img(:src='data.image2')
                    .copy
                        p(v-html='data.copy3')
                footer
                    p
                    button.hack.primary(@click='handleView') {{data.button2}}
        footer
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'howtoData' }),
        ...mapState(['view', 'howto']),
    },
    methods: {
        handleView() {
            this.$store.commit('handleView')
            this.$store.commit('handleFreeze', { val: true, time: 1500 })
        },
    },
}
</script>

<style lang="sass" scoped>
.howto-module
    display: flex
    justify-content: center
    width: 100%
    z-index: 1
    @include max
    .welcome
        display: grid
        grid-template-rows: 0.5fr auto 0.5fr
        width: 100%
        height: 100vh
        header, section, footer
            @include flex-center
        header
            position: relative
        section
            flex-flow: column
            h1
                font-family: 'sporty-pro', sans-serif
                font-size: 2.85rem
                letter-spacing: 3px
                font-weight: 500
                color: $cb-white
                text-shadow: 4px -4px 0 rgb(0 0 0 / 0.15), 4px 4px 0 rgb(0 0 0 / 0.15), -4px 4px 0 rgb(0 0 0 / 0.15), -4px -4px 0 rgb(0 0 0 / 0.15)
                line-height: 1.15
                max-width: 800px
                margin: -1rem 0 2rem 0
            .modal
                display: grid
                grid-template-rows: 0.5fr auto 1.5fr
                width: 80%
                height: auto
                border-radius: 2px
                border: 4px solid
                color: $cb-white
                opacity: 0 //
                // translate: 0 50% //
                background: rgb(16 58 36 / 65%)
                // background-image: url(~static/bg-modal-top.svg), url(~static/bg-modal-btm.svg)
                background-size: 100%
                background-position: top, bottom
                background-repeat: no-repeat
                header, section, footer
                    @include flex-center
                    padding: 1rem 5%
                header
                    @include x-font
                    font-size: 2rem
                    color: $cb-dark
                    span
                        color: white
                section
                    @include x-font
                    display:  flex
                    flex-flow: row
                    text-align: left
                    .copy
                        display: flex
                        flex-flow: column
                        justify-content: center
                        text-transform: uppercase
                        height: 125%
                        width: 80%
                        line-height: 1.15
                        p
                            width: 100%
                            margin-bottom: 3rem
                            text-shadow: 0 0 30px rgb(0 34 17 / 80%)
                            &:before
                                content: ''
                                position: absolute
                                width: 50px
                                height: 50px
                                margin: 8px 0 0 -80px
                                outline: 4px solid white
                                background: rgb(0 0 0 / 25%)
                                display: flex
                                justify-content: center
                                align-items: center
                                font-family: 'College Alt'
                                font-size: 2.25rem
                                font-weight: 600
                                display: none
                            &:nth-child(1):before
                                content: '1'
                            &:nth-child(2):before
                                content: '2'
                    .details
                        display: flex
                        justify-content: flex-start
                        width: 50%
                        height: 125%
                        margin-top: 1rem
                        img
                            width: 250px
                            border: 4px solid white
                            background-color: rgb(0 0 0 / 30%)
                            box-shadow: 0 0 40px rgb(0 34 17 / 40%)
                            height: 92%
                        span
                            text-align: left
                    &.new
                        flex-flow: column
                        p
                            margin: 0
                            text-align: center
                            font-size: 1.65rem
                            font-weight: 700
                            letter-spacing: 1px
                            line-height: 1.35
                            text-shadow: 0 0 30px rgb(0 34 17 / 80%)
                footer
                    @include x-font
                    flex-flow: column
                    p
                        margin-bottom: 2rem
                        font-weight: 400
                        letter-spacing: 0.025rem
                        line-height: 1.15
                        text-shadow: 0 0 30px rgb(0 34 17 / 80%)
                    button
                        max-width: 400px
                        margin-bottom: 1rem
// @media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
//     .howto-module
//         .welcome
//             grid-template-rows: 0.25fr 3.5fr 0.5fr
//             section
//                 h1
//                     font-size: 3.5rem
//                 .modal
//                     grid-template-rows: 0fr 2fr 0.5fr
//                     width: 92%
//                     background-image: url(~static/bg-modal-left.svg), url(~static/bg-modal-right.svg)
//                     background-position: top left
//                     section
//                         flex-flow: column
//                         .details
//                             img
//                                 width: 100%
//                                 height: 110%
//                                 margin: -5% 0 0 0
//                         .copy
//                             width: 90%
//                             min-height: 325px
//                             font-size: 2rem
//                             margin-top: 1rem
//                             p
//                                 margin-bottom: 1rem
//                     footer
//                         p
//                             width: 96%
//                             font-size: 2rem
//                         button
//                             height: 90px
//                             max-width: 98%
//                             font-size: 1.95rem
</style>
