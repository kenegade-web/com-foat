<template lang="pug">
.outro-module
    .results
        header
        section
            .modal
                header
                    h1(v-html='title')
                section
                    .response(v-if='win')
                        img(:src='data.win.image')
                        p(v-html='data.win.copy')
                    .response(v-else)
                        img(:src='data.lose.image')
                        p(v-html='data.lose.copy')
                footer
                    .option
                        button.primary(@click='handleView("form")') {{data.button1}}
                        button.primary(@click='handleView("restart")') {{data.button2}}
        footer
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'resultData' }),
        ...mapState(['view', 'score', 'win']),
        options() {
            return this.data.options.slice(1)
        },
        title() {
            return `${this.data.title} <span style="font-family: 'College Alt'; font-size: 4rem; letter-spacing: 3px; font-weight: 700; text-shadow: 4px -4px 0 rgb(0 0 0 / 0.15), 4px 4px 0 rgb(0 0 0 / 0.15), -4px 4px 0 rgb(0 0 0 / 0.15), -4px -4px 0 rgb(0 0 0 / 0.15); line-height: 1.15; margin: -1rem 0 2rem 0;">${this.score}</span> POINTS!`
        },
    },
    methods: {
        handleView(val) {
            val === 'restart' ? (this.$store.commit('handleRestart'), this.$store.commit('handleView')) : this.$store.commit('handleView')
        },
    },
}
</script>

<style lang="sass" scoped>
.outro-module
    display: flex
    justify-content: center
    position: relative
    width: 100%
    z-index: 1
    @include max
    .results
        display: grid
        grid-template-rows: 0.5fr 4fr 0.5fr
        width: 100%
        height: 100vh
        header, section, footer
            @include flex-center
        header
            position: relative
        section
            .modal
                display: grid
                grid-template-rows: 0.5fr 4fr 1.25fr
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
                    padding: 0 5%
                header
                    @include x-font
                    align-items: flex-end
                    margin-top: 20px
                    font-size: 2rem
                    span
                        color: white
                section
                    @include x-font
                    .response
                        display: grid
                        grid-template-rows: auto
                        height: 100%
                        width: 100%
                        justify-content: center
                        align-content: space-around
                        img
                            max-height: 220px
                            border-radius: 2px
                            margin: 2rem auto
                            border: 5px solid $cb-secondary
                        p
                            font-size: 1.5rem
                            padding-bottom: 0.85rem

                footer
                    align-items: flex-start
                    padding: 1rem 2.5rem
                    .option
                        width: 100%
                        height: 100%
                        max-height: 80%
                        button
                            font-size: 1.05rem
                            letter-spacing: 0.005rem
                            max-width: 40%
                            margin: 0 1%
                            min-height: 50px
                            max-height: 100%
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .outro-module
        .results
            grid-template-rows: 1fr 4fr 1fr
            section
                .modal
                    grid-template-rows: auto
                    width: 92%
                    header
                        h1
                            font-size: 2.2rem
                            max-width: 100%
                    section
                        min-height: auto
                        .response
                            img
                                max-height: 300px
                            p
                                font-size: 1.7rem
                                line-height: 2rem
                                padding: 0
                    footer
                        flex-flow: column
                        align-items: flex-start
                        button
                                height: 90px
                                max-width: 90%
                                font-size: 2rem
                        .option
                            width: 100%
                            text-align: center !important
                            padding-right: 0 !important
                            margin-bottom: 2rem
                            button
                                height: 90px
                                max-width: 90%
                                font-size: 2rem
                                margin: 2.5% auto
                                align-items: center
                                font-size: 1.5rem
</style>
