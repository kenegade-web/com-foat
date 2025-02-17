<template lang="pug">
.howto-module
    include ../../assets/pug/index
    .instructions
        section
            .modal#howto
                section(v-if="view==='soccer'")
                    .details
                        img(:src='soccerData.image1')
                    .copy.text-left
                        h1(v-html='soccerData.title')
                        p(v-html='soccerData.copy')
                        p(v-html='soccerData.copy1')
                        p.earning(v-html="throwsEarned") 
                        button.hack.primary(@click='handleView') {{soccerData.button2}}
                section(v-if="view==='archery'")
                    .details
                        img(:src='archeryData.image1')
                    .copy.text-left
                        h1(v-html='archeryData.title')
                        p(v-html='archeryData.copy')
                        p(v-html='archeryData.copy1')
                        p.earning(v-html="throwsEarned") 
                        button.hack.primary(@click='handleView') {{archeryData.button2}}
                section(v-if="view==='basketball'")
                    .details
                        img(:src='basketballData.image1')
                    .copy.text-left
                        h1(v-html='basketballData.title')
                        p(v-html='basketballData.copy')
                        p(v-html='basketballData.copy1')
                        p.earning(v-html="timeEarned") 
                        button.hack.primary(@click='handleView') {{basketballData.button2}}
</template>

<script>
import gsap from 'gsap'
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ soccerData: 'howtoSoccerData', archeryData: 'howtoArcheryData', basketballData: 'howtoBasketballData' }),
        ...mapState(['view', 'howto', 'throws']),
        throwsEarned() {
            let throwCopy =
                this.throws === 5 ? `You got all the questions correct, so you earned 4 shots, plus a bonus ${this.shot}! Have fun!` :
                    this.throws === 0 ? `Next time, answer more questions correctly to earn more shots. We'll give you one this time, anyway.` : `You earned ${this.throws} shots.  Have fun!` 
            return throwCopy
        },
        timeEarned() {
            let timeCopy =
                this.throws === 5 ? `You got all the questions correct, so you earned 30 seconds on the clock, plus a 5 second bonus! Have fun!` :
                this.throws === 0 ? `Answer more questions correctly, and give yourself a chance next time.  We'll put 10 seconds on the clock, anyway.` :  `You earned ${this.time} seconds on the clock.  Have fun!`
            return timeCopy
        },
        time(){
            return +(10 + this.throws * 5)
        },
        shot() {
            return this.view === 'soccer' ? 'ball' : 'arrow'
        },
    },
    methods: {
        handleView() {
            this.$store.commit('handleView')
            this.$store.commit('handleFreeze', { val: true, time: 1500 })
        },
    },
    mounted() {
        gsap.set('.modal#howto', { x: '100%' })
        gsap.to('.modal#howto', { duration: 1, x: 0, delay: 1, opacity: 1, ease: 'power4.out' })
    },
}
</script>

<style lang="sass" scoped>
.howto-module
    display: flex
    justify-content: center
    width: 100%
    height: 100%
    z-index: 1
    // @include max
    .instructions
        position: relative
        display: flex
        flex-direction: column
        justify-content: center
        width: 100%
        height: 100vh
        section, footer
            @include flex-center
        section
            position: relative
            h1
                @include paris-font
                font-size: 2.85rem
                font-weight: 500
                color: $fb-white
                line-height: 1.15
                opacity: 1 //
                margin-bottom: 20px

            .modal
                display: flex
                width: 100%
                height: auto
                color: $cb-white
                opacity: 0 //
                // translate: 0 50% //
                padding: 2%
                background: $cb-dark
                section
                    @include flex-center
                    @include max
                    @include x-font
                    font-size: 1.4rem
                    font-weight: 300
                    margin: auto
                    .details
                        width: 35%
                        margin-right: 3rem
                        box-shadow: 0 0 10px #0000006b
                        background: #1a4ebc82
                    .copy
                        padding-left: 2%
                        button
                            margin-top: 1rem
                    p
                        margin-bottom: 1rem
                        &.earning
                            font-size: 1.6rem
                            color: $cb-secondary

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .howto-module
        .instructions
            section
                .modal
                    section
                        .details
                            width: 60%
                            margin-right: 1rem
                        .copy
                            font-size: 1.7rem
                            &.earning
                                font-size: 1.85rem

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
