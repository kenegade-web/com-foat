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
                    p.pb-4(class="w-10/12" v-html='golfData.copy1' )
                .clubs.w-full(:class="{'disable-clubs': gamePart !== 'chooseClub'}")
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
        gsap.set('.modal#intro', { x: "-110%" })
        gsap.set('.modal-bg', { opacity: 0 })
        const tl = gsap.timeline()
            // tl.to('.intro-module', { x: 0, duration: 1, ease: 'sine' }, '0.5')
            //   .to('.modal-bg', { x: 75, duration: 2, ease: 'power.inOut' }, '< 1')
        tl.to('.modal#intro', { duration: 1, x: 0, delay: .5, ease: 'power.inOut' })
        tl.set('.modal-bg', { opacity: 1 })
        tl.to('.modal-bg', { duration: 2.5, x: 75,  ease: 'power.inOut'})

    },
    computed: {
        ...mapGetters({ golfData: 'introGolfData' }),
        ...mapState(['view', 'howto','gamePart', 'clubsOptimized']),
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
            if (this.clubsOptimized) {
                this.$store.commit('handleView')
                this.$store.commit('handleFreeze', { val: true, time: 1500 })
            }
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
            height: auto
            section
                @include flex-center
                @include max
                @include x-font
                font-size: 1.4rem
                font-weight: 300
                margin: auto
                h1
                    margin-bottom: 1rem
                p
                    margin-bottom: 1rem
                .copy
                    display: flex
                    flex-direction: column
                    justify-content: center
                    align-items: center
                    min-height: 250px
                    color: $cb-black
                    strong
                        font-weight: 600
                    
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
                    &.disable-clubs
                        .club-choice
                            &:first-child,
                            &:last-child
                                transition: all 1s
                                pointer-events: none
                                opacity: 0.5
                                scale: 0.5
        .modal-bg
            min-height: 550px
            height: auto
            transition-delay: 0s
            transition-duration: 0s
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .gameintro-module
        section
            .modal
                border-radius: 20px
                width: 90vw
                margin: auto
                padding: 20px
                margin: -20vh auto
                section
                    p
                        font-size: 1.8rem
                        margin: 2rem auto
                    .copy
                        h1
                            font-size: 2.5rem
                        min-height: 400px
                        padding: 0 20px
                    .clubs
                        .club-choice
                            width: 100%
                            font-size: 1.5rem
                            margin: auto .5rem
                            // margin-bottom: 1rem
            .modal-bg
                display: none
</style>
