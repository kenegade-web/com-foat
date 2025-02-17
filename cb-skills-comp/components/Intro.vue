<template lang="pug">
.intro-module
    include ../assets/pug/index
    .welcome(:class='{alt: intro}')
        header
            img.cb-logo(src="cb-flag-lockup.svg")
        section
            .modal(v-if='intro')
                header
                    img.mt-3(src="QfG-Logo.svg")
                section(v-if='firstLoad')
                    h1(v-html='data.subhead' style="margin-top: 3rem")
                section(v-else)
                    span.mt-3(v-html='data.copy')
                    //- span.mt-3(v-html='data.copy2')
                footer
                    //- button.leaderboard.secondary(@click='showLeader' v-if="!firstLoad") {{data.leaderboard}}
                    button.start.red(@click='handleView' v-if="!firstLoad") {{data.button}}
                    button.start.red(@click='handleView' v-if="firstLoad") BEGIN
            .option(v-if='!intro')
        footer
            img.cb-kn-logo(src="cb-kn-logo.png" @click="handlePreview")
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'introData' }),
        ...mapState(['view', 'intro', 'firstLoad']),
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
            this.$store.dispatch('goToLeaderboard')
        },
        handleDevBasketball() {
            this.$store.commit('handleDevBasketball')
            setTimeout(() => {
                this.$store.commit('setAnimate', 'fadeQuestion')
            }, 1000)
        },

        handlePreview(event) {
            if (event.shiftKey) {
                this.$store.commit('handleDevBasketball')
                setTimeout(() => {
                    this.$store.commit('setAnimate', 'fadeQuestion')
                }, 1000)
            }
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
    // @include max
    .welcome
        position: relative
        display: grid
        grid-template-rows: 1fr 4fr 0.5fr
        width: 100%
        height: 100vh
        header, section, footer
            @include flex-center
        header
            position: relative
            min-height: 110px
            background: linear-gradient(180deg, #0000008a, transparent)
            a
                width: 100%
                max-width: 600px
                z-index: 2
            .cb-logo
                width: 30%
                min-width: 300px
                max-width: 350px
                position: absolute
        section
            position: relative
            h1
                @include x-font
                font-size: 1.8rem
                font-weight: 500
                color: $cb-white
                line-height: 1.15
                margin: 2rem
                opacity: 1 //

            .modal
                display: grid
                grid-template-rows: 0.5fr auto 1.5fr
                width: 100%
                height: auto
                color: $cb-white
                opacity: 1 //
                // translate: 0 50% //
                background: $cb-dark

                header, section, footer
                    @include flex-center
                    // padding: 0 5%
                header
                    @include x-font
                    font-size: 2.25rem
                    line-height: 1.15
                    img
                        max-width: 500px
                section
                    @include max
                    @include x-font
                    font-size: 1.4rem
                    font-weight: 300
                    margin: auto
                    span
                        line-height: 1.35
                        span
                            display: block
                footer
                    button
                        max-width: 350px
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
        footer
            .cb-kn-logo
                width: 250px
                align-self: flex-end
                margin-bottom: 1rem
                // pointer-events: none

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .intro-module
        .welcome
            header
                .cb-logo
                    width: 80%
                    max-width: 500px
            section
                h1
                    font-size: 2rem
                    margin: -1rem 0 2rem 0
                .modal
                    min-height: 40vh
                    padding-bottom: 30px
                    header
                        font-size: 2rem
                        img
                            max-width: 60vw
                    section
                        font-size: 1.5rem
                        padding: 3%
                    footer
                        flex-direction: column-reverse
                        button
                            max-width: 300px
                            margin: 1rem auto
            footer
                .cb-kn-logo
                    width: 250px
                    align-self: center
</style>
