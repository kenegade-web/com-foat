<template lang='pug'>
.leader-module
    .enter
        header.top
            //- img.top(src='fb-logo.svg')
        section
            .modal
                header
                    button.close(@click='handleView') &#x2715
                    h1 Big Game Hall of Fame
                    .details 
                        h2.name Name
                        h2.score.text-center Score
                section
                    .board
                        .row(v-for="item in leaderboard" index="item.id")
                            span {{item.first_name}} {{item.last_name}}
                            span.text-center {{item.score}}
                footer
        footer
</template>

<script>
import { mapState } from 'vuex'
export default {
    computed: {
        ...mapState(['view', 'leaderboard']),
    },
    mounted() {
        this.$store.dispatch('getLeaderboard')
    },
    data() {
        return {
            entry: {
                first_name: '',
                last_name: '',
                score: '',
            }
        }
    },
    methods: {
        handleView() {
            this.$store.commit('hideLeaderboard')
        },
    }
}
</script>

<style lang='sass' scoped>
.leader-module
    display: flex
    justify-content: center
    position: relative
    width: 100%
    z-index: 10000
    @include max
    .enter
        display: flex
        flex-direction: column
        width: 100%
        height: 98vh
        header, section, footer
            @include flex-center
        header
            &.top
                margin-bottom: -80px
            img.top
                max-width: 220px
                margin-top: 0.5rem
                z-index: 99
            button
                max-width: 43px
                font-size: 0.9em
                padding-left: 7px
                position: absolute
                top: -4px
                right: -4px
                height: 42px
                line-height: 0
                padding: 8px 0 0 4px
                font-weight: 500
                color: $cb9-white
                border: none
                &:hover
                    opacity: 0.8
                    background: transparent
        section
            .modal
                display: grid
                grid-template-rows: auto
                width: 80%
                height: auto
                border-radius: 2px
                border: 4px solid 
                color: $cb9-white
                // opacity: 0 //
                // translate: 0% //
                background: rgb(16 58 36 / 65%)
                background-image: url(~static/bg-modal-top.svg)
                background-size: 100%
                background-position: top
                background-repeat: no-repeat
                position: relative
                header, section, footer
                    @include flex-center
                    padding: 0.5rem 5% 1rem 5%
                header
                    @include x-font
                    flex-flow: column
                    font-size: 2rem
                    color: $cb9-white
                    padding-bottom: 0
                    h1
                        font-family: 'sporty-pro', sans-serif
                        font-size: 2.25rem
                        letter-spacing: 3px
                        font-weight: 500
                        color: $cb9-white
                        text-shadow: 4px -4px 0 rgb(0 0 0 / 0.15), 4px 4px 0 rgb(0 0 0 / 0.15), -4px 4px 0 rgb(0 0 0 / 0.15), -4px -4px 0 rgb(0 0 0 / 0.15)
                        line-height: 1.15
                        margin: 3rem 0 1rem 0
                    .details
                        display: grid
                        width: 100%
                        grid-template-columns: 2fr 1fr
                        font-size: 1.8rem
                        text-transform: uppercase
                        font-weight: 600
                        font-size: 1.6rem
                        .name
                            padding-left: 2rem
                            text-align: left
                            margin: 0
                section
                    @include x-font
                    display: flex
                    color: $cb9-white
                    .board
                        display: flex
                        flex-flow: column
                        justify-content: flex-start
                        width: 100%
                        padding-bottom: 2rem
                        max-height: 40vh
                        overflow-y: scroll
                        .row
                            display: grid
                            width: 100%
                            grid-template-columns: 2fr 1fr
                            text-align: left
                            padding: .5rem 0.3rem 0.3rem 2rem
                            font-size: 18px
                            &:nth-child(odd)
                                background: transparentize($cb9-white, 0.92)
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .leader-module
        .enter
            section
                .modal
                    width: 92%
                    header
                        padding: 0.5rem 1rem 1rem 1rem
                    section
                        .board
                            max-height: 58vh
</style>
