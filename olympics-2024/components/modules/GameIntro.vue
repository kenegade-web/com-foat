<template lang="pug">
.gameintro-module
    include ../../assets/pug/index
    .intro
        section
            .modal#intro
                section(v-if="view=='soccer'")
                    .copy
                        h1(v-html='soccerData.title')
                        p(v-html='soccerData.copy1' v-if="intro1")
                        p(v-html='soccerData.copy2' v-if="intro2")
                        button.hack.primary(@click='handleNext') {{this.intro1 ? soccerData.button1 : soccerData.button2}}
                section(v-if="view=='archery'")
                    .copy
                        h1(v-html='archeryData.title')
                        p(v-html='archeryData.copy1' v-if="intro1")
                        p(v-html='archeryData.copy2' v-if="intro2")
                        button.hack.primary(@click='handleNext') {{this.intro1 ? archeryData.button1 :archeryData.button2}}
                section(v-if="view=='basketball'")
                    .copy
                        h1(v-html='basketballData.title')
                        p(v-html='basketballData.copy1' v-if="intro1")
                        p(v-html='basketballData.copy2' v-if="intro2")
                        button.hack.primary(@click='handleNext') {{this.intro1 ? basketballData.button1 :basketballData.button2}}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import gsap from 'gsap'
export default {
    mounted() {
        gsap.set('.modal#intro', { x: "100%" })
        gsap.to('.modal#intro', { duration: 1, x: 0, delay: 1.5, opacity: 1, ease: 'power4.out' })
    },
    computed: {
        ...mapGetters({ soccerData: 'introSoccerData', archeryData: 'introArcheryData', basketballData: 'introBasketballData'  }),
        ...mapState(['view', 'howto']),
    },
    data() {
        return {
            intro1: true,
            intro2: false,
        }
    },
    methods: {
        handleNext() {
            if (this.intro1) {
                this.intro1 = false
                this.intro2 = true
            } else if (this.intro2) {
                this.intro2 = false;
                this.handleView();
            }
        },
        handleView() {
            this.$store.commit('handleView')
            this.$store.commit('handleFreeze', { val: true, time: 1500 })
        },
    },
}
</script>

<style lang="sass" scoped>
.gameintro-module
    display: flex
    justify-content: center
    width: 100%
    height: 100%
    z-index: 1
    // @include max
    .intro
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
                @include x-font-bold
                font-size: 2.85rem
                font-weight: 500
                color: $fb-white
                line-height: 1.15
                opacity: 1 //

            .modal
                display: flex
                width: 100%
                height: auto
                color: $cb-white
                opacity: 0 //
                // translate: 0 50% //
                padding: 2%
                background: transparentize($cb-dark, .1)
                section
                    @include flex-center
                    @include max
                    @include x-font
                    font-size: 1.4rem
                    font-weight: 300
                    margin: auto
                    p
                        margin-bottom: 1rem
                    .copy
                        display: flex
                        flex-direction: column
                        justify-content: space-around
                        align-items: center
                        min-height: 350px
                        button
                            margin-top: 1rem

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .gameintro-module
        .intro
            section
                .modal
                    padding: 2rem
                    min-height: 40vh
                    section
                        p
                            font-size: 1.8rem
                            margin: 2rem auto
                        .copy
                            h1
                                font-size: 2.5rem
                            min-height: 500px
                            padding: 0 20px
                    button
                        font-size: 1.5rem
                        margin-bottom: 1rem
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
