<template lang="pug">
.gameintro-module
    header
    section#intro
        .modal.bonus
            header
            section.w-full.flex-col
                .copy
                    h1(v-html='golfData.title')
                    p.pb-4(class="w-10/12" v-html='golfData.copy1' )
                .clubs.w-full
                    button.primary(@click='handleView')
                        //- img.club-icon(src="button.icon")
                        span GOT IT
            footer
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import gsap from 'gsap'
export default {
    mounted() {
        gsap.set('section#intro', { scale: "0", rotation: "-180" })
        const tl = gsap.timeline()
            // tl.to('.intro-module', { x: 0, duration: 1, ease: 'sine' }, '0.5')
            //   .to('.section-bg', { x: 75, duration: 2, ease: 'power.inOut' }, '< 1')
        tl.to('section#intro', { duration: 1, scale: 1, delay: .5,  rotation: "0", ease: 'back.out' })

    },
    computed: {
        ...mapGetters({ golfData: 'introGolfData' }),
        ...mapState(['view', 'howto','gamePart']),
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
    // @include max
    header, section, footer
        @include flex-center
    section
        height: 100%
        h1
            @include x-font-bold
            font-size: 2.85rem
            font-weight: 500
            color: $cb-primary
            line-height: 1.15

        .modal.bonus
            display: flex
            height: auto
            backdrop-filter: blur(10px)
            background: transparentize($cb-tertiary, .25)
            border-radius: 20px
            padding: 2rem
            section
                @include flex-center
                @include max
                @include x-font
                font-size: 1.4rem
                font-weight: 300
                margin: auto
                h1
                    margin-bottom: 1rem
                    color: $cb-white
                p
                    margin-bottom: 1rem
                    color: $cb-white
                    font-weight: 400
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
