<template lang="pug">
.outro-module
    include ../assets/pug/index
    .outro
        section
            .modal#outro
                header
                    img(src="~static/players_cb_lockup.png")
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
                        span(v-if="medal === 'none'")
                            img(:src='data.none.image' )
                            p(v-html='data.none.copy')
                    .copy
                        h1(v-html='data.nomedal' v-if="medal === 'none'")
                        h1(v-html='data.title' v-else)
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
        display: flex
        flex-direction: column
        width: 100%
        height: 100vh
        header, section, footer
            @include flex-center
        header
            // background: linear-gradient(180deg, #0000008a, transparent)
            max-width: none
            padding-top: 1%
        section
            height: 100%
            h1
                @include paris-font
                font-size: 2.55rem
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
                padding: 0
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
                        text-align: left
                        padding-left: 2%
                        h2
                            font-size: 1.25em
                        button
                            margin-top: 1rem
                    p
                        margin-bottom: 1rem
                footer
                    justify-content: center
                    button
                        margin: auto 1rem
                        max-width: 300px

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
