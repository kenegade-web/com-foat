<template lang='pug'>
.outro-module
    header.flex(style="flex-direction: row;")
        span
            h3 Comcast Business
            h2 <strong>Solutions Explorer:</strong> Urgent Health
        p.text-3xl Time:  <strong>{{entry.time_1}}</strong>
    section
        span
            h3
                span(v-if='form' v-html='finish.title')
                span(v-else v-html='finish.copy4')
            p(v-html='finish.copy' v-if='form')
            //- p(v-else v-html='finish.copy4')
            .form-wrap.mt-5(v-if='form')
                ModulesFormWrap
            span(v-else)
                .flex.mt-5
                    img(class="w-1/6 p-4" src='img/cb-healthcare.svg')
                    p(class="w-5/6" v-html='finish.copy2')
                p.text-2xl.font-bold(v-html='finish.copy3')
    footer(v-if='!form')
        button.secondary.xl(@click='handleExit' v-html='finish.button')
        //- button.secondary.xl(@click='goLeader' v-html='finish.button')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'outroData', finish: 'finishData' }), ...mapState(['outro', 'modalSize', 'boardSize', 'result', 'room', 'combo', 'entry', 'form']),
    },

    methods: {
        handleExit() {
            this.$store.commit('handleExit')
        },
        goLeader() {
            // this.$store.dispatch('openLeaderboard')
        }
    },
}
</script>

<style lang='sass' scoped>
.outro-module
    @include flex-center-absolute
    flex-direction: column
    min-height: 525px !important
    padding: 0 2.5%
    border-radius: 1rem
    background: radial-gradient(ellipse, rgb(85, 138, 246) 27%, rgb(25, 42, 168) 66%, #192f61 100%)
    border: 2px solid #d6d6d6
    z-index: 100
    max-height: 650px
    max-width: 1300px
    justify-content: space-evenly
    header, section, footer
        @include flex-center
        font-family: montserrat, sans-serif
        font-size: 1.3rem
        line-height: 1.2
        // height: 33.333%
        width: 100%
        color: $cb-white
        z-index: 100
    header
        padding: 0 2.5%
        flex-direction: row
        justify-content: space-between
        h3
            font-family: XReg, sans-serif
            font-size: 2.15rem
            line-height: 1.05
            margin-bottom: -0.15rem
            color: $cb-secondary
        h2, h1
            font-size: 2.2rem
            line-height: 1.05
            font-weight: 600
        h2
            strong
                font-weight: 500
        span
            text-align: left
            margin-top: -1%
            cursor: pointer
            opacity: 1
            transition: opacity 0.35s ease
            &:hover
                opacity: 0.78
    section
        text-align: left
        font-size: 1.25rem
        line-height: 1.25
        padding: 0 2.5%
        .flex
            align-items: center
            p
                text-align: left
        p
            padding: 0 2.5%
            line-height: 1.5
            text-align: center
        h3
            font-size: 1.5rem
            font-weight: 700
            text-align: center
    footer
        flex-flow: column
        p
            font-weight: 600
        .buttons
            @include flex-center
            justify-content: space-between
            width: 100%
            padding: 0 2.5%
            margin-top: 1rem
            button
                line-height: 1
                max-width: 48%
                &.xl
                    font-size: 1.15rem
                    height: 64px
    &.intro-3
        .buttons
            justify-content: center
    .overlay
        position: fixed
        width: 100%
        height: 100%
        z-index: 99
        cursor: pointer
@media (max-height: 650px)
    .outro-module
        width: 90% !important
        height: 80% !important
        padding-bottom: 1rem
        .br
            display: none
</style>
