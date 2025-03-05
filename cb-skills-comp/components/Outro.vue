<template lang="pug">
.outro-module
    include ../assets/pug/index
    .outro
        header
        section
            .modal(v-if='intro')
                header
                    img.cb-logo(src="players_cb_lockup.png")
                section
                    h1.w-full(v-html='data.subhead')
                    span.mt-3(v-html='data.copy')
                footer
                    button.start(@click='handleView' v-html='data.button') 
                    small.mt-6(v-html='data.disclaim')
            .modal-bg.slide-in(:style="this.modalSize")
        footer
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import gsap from 'gsap'
export default {
    mounted() {
        gsap.set('.modal#outro', { x: "100%" })
        // gsap.to('.modal#outro', { duration: 1, x: 0,  opacity: 1, ease: 'power4.out' })
        gsap.to('.modal#outro', { duration: 1, x: 0, delay: 6.5, opacity: 1, ease: 'power4.out' })
    },
    computed: {
        ...mapGetters({ data: 'resultData' }),
        ...mapState(['view', 'score', 'win', 'medal']),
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
        display: grid
        grid-template-rows: 0.25fr auto 0.25fr
        width: 100%
        height: 100vh
        header, section, footer
            @include flex-center
        header
            position: relative
            min-height: 110px
            .cb-logo
                width: 35%
                min-width: 300px
                max-width: 450px
                position: absolute
        section
            position: relative
            align-items: flex-start
            flex-flow: column
            .modal
                grid-template-rows: 0.5fr auto
            h1
                @include x-font
                font-size: 1.8rem
                font-weight: 500
                color: $cb-primary
                line-height: 1.15
                margin:  1rem 0
                opacity: 1 //
            span
                color: $cb-black
                font-size: 1.2rem
                line-height: 1.75
            footer
                flex-direction: column
                justify-content: flex-start
                small
                    font-weight: 400
                    color: $cb-black
                    margin-top: 1rem

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .outro-module
        grid-template-rows: .5fr 2fr .5fr
        .outro
            section
                .modal
                    grid-template-rows: 0.5fr auto 1fr
                    height: 80%
                    header
                        img
                            max-width: 70vw
                        h1
                            font-size: 2.2rem
                            max-width: 100%
                    section
                        display: flex
                        min-height: auto
                        flex-direction: column
                        .details
                            width: 60%
                            display: none
                            span
                                display: flex
                                align-items: center
                                img
                                    max-width: 20%
                                p
                                    width: 80%
                                    line-height: 1
                                    margin: auto
                        .copy
                            padding: 0 3%
                            text-align: center
                            h1
                                font-size: 2em
                            h2
                                font-size: 1.7em
                            p
                                font-size: 1.5em
                                margin-top: 1em
                                margin-bottom: 1em
                        button  
                            margin-top: 1rem
                    footer
                        display: flex
                        flex-direction: column
                        padding-bottom: 1rem
                        button
                            margin: 1rem
                            font-size: 2rem
                            height: 70px
                            max-width: 400px

</style>
