<template lang='pug'>
.game-module
    include ../../assets/pug/index
    ModulesQuestion(v-if='modal')
    .game-board
        header
            span HOLE 10
        section
            .question
                .copy
                    span Comcast Business SD-WAN is a Secure Networking solution designed to keep businesses secure and connected, letting them:
                .hole
                    img(src='img/hole-10-up.png')
            .options
                button Monitor & View their entire network
                button Manage network traffic across locations
                button Connect applications to the cloud
                button All of the Above

        footer
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({}), ...mapState(['view', 'modal', 'correct']) },
    methods: {
        handleAudio(mode, id) {
            this.$store.dispatch('audio/handleAudio', {
                mode: mode,
                audioId: id,
            })
        }
    }
}
</script>

<style lang='sass' scoped>
.game-module
    @include flex-center-fill
    position: relative
    .game-board
        display: flex
        flex-direction: column
        align-items: center
        width: 78%
        height: 78%
        min-height: 380px
        max-height: 620px
        background: $cb9-white
        header, section, footer
            @include flex-center-fill
        header
            height: 12.5%
            width: 100%
            padding: 1% 0 0.5% 0
            background: $cb9-tertiary
            span
                @include x-font-bold
                color: $cb9-dark
        section
            height: 85%
            width: 94%
            padding-top: 2.5%
            .question
                display: flex
                flex-flow: column
                justify-content: flex-start
                width: 60%
                height: 100%
                font-size: 1.5rem
                font-weight: 300
                line-height: 1.1
                text-align: left
                .copy
                    @include flex-center
                    align-items: flex-start
                    height: 30%
                    padding: 1rem 2rem 1rem 0
                    text-align: left
                .hole
                    @include flex-center
                    align-items: flex-start
                    height: 70%
                    img
                        max-height: 100%
            .options
                @include flex-center
                flex-flow: column
                justify-content: space-between
                align-self: flex-start
                padding-top: 1rem
                width: 40%
                height: 90%
                max-height: 380px
                button
                    max-width: 96%
                    color: $cb9-black
                    border-color: $cb9-black
                    border-radius: 8px
                    font-size: 1rem
                    padding-left: 0.4rem
                    padding-right: 0.4rem
                    &:hover
                        color: $cb9-primary
                        border-color: $cb9-primary
        footer
            height: 2.5%
//

// @media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
//     .game-module
@media (max-width: 980px) 
    .game-module
        .game-board
            section
                flex-flow: column
                .question
                    width: 100%
                    height: 60%
                    flex-flow: row
                    .copy
                        width: 60%
                        height: auto
                    .hole
                        width: 40%
                        height: auto
                .options
                    width: 100%
                    height: 40%
                    flex-flow: row wrap
                    button
                        max-width: 48%
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .game-module
        .game-board
            @include flex-center-fill
            width: 92%
            max-height: 92%
            background: $cb9-white
            .question
                .copy
                    padding-left: 1rem !important
            .options
                max-height: 28% !important
                button
                    height: 80px

</style>
