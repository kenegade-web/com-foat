<template lang="pug">
.outro-module
    include ../assets/pug/index
    .outro
        section
            .modal#outro
                header
                    img(src="~static/QfG-Logo.svg")
                section
                    .details
                        span(v-if="medal === 'gold'")
                            img(:src='data.gold.image' )
                            p(v-html='data.gold.copy')
                        span(v-if="medal === 'silver'")
                            img(:src='data.silver.image' )
                            p(v-html='data.silver.copy')
                        span(v-if="medal === 'bronze'")
                            img(:src='data.bronze.image' )
                            p(v-html='data.bronze.copy')
                    .copy.text-left
                        h1(v-html='data.title')
                        h2.mt-3.uppercase(v-html='this.points')
                        p(v-html='data.copy')
                        p(v-html='data.copy2')
                footer
                    button.red(@click='handleView("leaderboard")') {{data.button1}}
                    button.primary(@click='handleView("restart")') {{data.button2}}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import gsap from 'gsap'
export default {
    mounted() {
        gsap.set('.modal#outro', { x: "100%" })
        gsap.to('.modal#outro', { duration: 1, x: 0, delay: 6.5, opacity: 1, ease: 'power4.out' })
    },
    computed: {
        ...mapGetters({ data: 'resultData' }),
        ...mapState(['view', 'score', 'win']),
        medal() {
            return this.score >= 100 ? 'gold' : this.score >= 75 ? 'silver' : 'bronze'
        },
        points() {
            return `You Scored <span style="font-weight: 700; text-shadow: 4px -4px 0 rgb(0 0 0 / 0.15), 4px 4px 0 rgb(0 0 0 / 0.15), -4px 4px 0 rgb(0 0 0 / 0.15), -4px -4px 0 rgb(0 0 0 / 0.15); line-height: 1.15; margin: -1rem 0 2rem 0;">${this.score}</span> POINTS!`
        },
    },
    methods: {
        handleView(val) {
            console.log(val)
            val === 'restart' ? this.$store.commit('handleView') : this.$store.dispatch('goToLeaderboard')
        },
    },
}
</script>

<style lang="sass" scoped>
.outro-module
    display: flex
    flex-direction: column
    justify-content: center
    width: 100%
    height: 100%
    z-index: 1
    // @include max
    .outro
        position: relative
        display: flex
        flex-direction: column
        width: 100%
        height: 100vh
        header, section, footer
            @include flex-center
        section
            height: 100%
            h1
                @include paris-font
                font-size: 2.85rem
                font-weight: 500
                color: $fb-white
                line-height: 1.15
                opacity: 1 //
            .modal
                display: grid
                grid-template-rows: 0.5fr auto 1.5fr
                width: 100%
                height: auto
                color: $cb-white
                opacity: 0 //
                // translate: 0 50% //
                padding: 2%
                background: $cb-dark
                header
                    img
                        max-width: 450px
                section
                    @include flex-center
                    @include max
                    @include x-font
                    font-size: 1.4rem
                    font-weight: 300
                    margin: auto
                    .details
                        width: 50%
                    .copy
                        padding-left: 2%
                        button
                            margin-top: 1rem
                    p
                        margin-bottom: 1rem
                footer
                    justify-content: center
                    button
                        margin: auto 1rem
                        max-width: 300px

// @media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
//     .outro-module
//         .results
//             grid-template-rows: 1fr 4fr 1fr
//             section
//                 .modal
//                     grid-template-rows: auto
//                     width: 92%
//                     header
//                         h1
//                             font-size: 2.2rem
//                             max-width: 100%
//                     section
//                         min-height: auto
//                         .response
//                             img
//                                 max-height: 300px
//                             p
//                                 font-size: 1.7rem
//                                 line-height: 2rem
//                                 padding: 0
//                     footer
//                         flex-flow: column
//                         align-items: flex-start
//                         button
//                                 height: 90px
//                                 max-width: 90%
//                                 font-size: 2rem
//                         .option
//                             width: 100%
//                             text-align: center !important
//                             padding-right: 0 !important
//                             margin-bottom: 2rem
//                             button
//                                 height: 90px
//                                 max-width: 90%
//                                 font-size: 2rem
//                                 margin: 2.5% auto
//                                 align-items: center
//                                 font-size: 1.5rem
</style>
