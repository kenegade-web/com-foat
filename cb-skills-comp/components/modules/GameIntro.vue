<template lang="pug">
.gameintro-module
    include ../../assets/pug/index
    header
    section
        .modal#intro
            header
            section.w-full.flex-col(v-if="view=='golf'")
                .copy
                    h1(v-html='golfData.title')
                    p.pb-4(v-html='golfData.copy1' v-if="intro1")
                    p(v-html='golfData.copy2' v-if="intro2")
                .clubs.w-full
                    button.club-choice.primary(@click='handleView' v-for="(button, index) in golfData.buttons" :key="index")
                        img.club-icon(:src="button.icon")
                        span {{ button.club }}
            footer
        .modal-bg.slide-in
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import gsap from 'gsap'
export default {
    mounted() {
        gsap.set('.modal#intro', { x: "-100%" })
        gsap.set('.modal-bg', { x: "-100%", duration: 0 })
        gsap.to('.modal#intro', { duration: 1, x: 0, delay: .5, ease: 'power.inOut'})
        gsap.to('.modal-bg', { duration: 3, x: 40,  delay: .24, ease: 'power.inOut'})
        
    },
    computed: {
        ...mapGetters({ golfData: 'introGolfData' }),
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
    position: relative
    display: grid
    grid-template-rows: 0.5fr auto 0.5fr
    width: 100%
    height: 100vh
    // @include max
    header, section, footer
        @include flex-start
    section
        height: 100%
        h1
            @include x-font-bold
            font-size: 2.85rem
            font-weight: 500
            color: $cb-primary
            line-height: 1.15
            opacity: 1 //

        .modal
            display: flex
            // width: 100%
            height: auto
            // color: $cb-white
            // opacity: 0 //
            // // translate: 0 50% //
            // padding: 2%
            // background: transparentize($cb-dark, .1)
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
                    min-height: 250px
                .clubs
                    display: flex
                    justify-content: center
                    .club-choice
                        cursor: pointer
                        width: 150px
                        height: 150px
                        margin: auto 2rem
                        img
                            width: 70px
                            height: 70px
        .modal-bg
            min-height: 550px
            height: auto
            transition-delay: 0s
            transition-duration: 0s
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
