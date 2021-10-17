<template lang='pug'>
.inside-screen(:class='view')
    transition(name='fade')
        HowTo(v-show='view === "howto"')
    transition(name='fade')
        Result(v-if='showResult')
    Info
    .view
        .center
            .screen.shdw
            .screen.grid
            .screen.border(:class='currentCategory')
            .screen.border.glow
            .screen.background
                transition(name='fade')
                    .topbar(v-show='view === "select"')
            transition(name='fade')
                .screen.title(v-show='view === "select"') Choose Your Tower
            transition(name='fade')
                .screen.below(v-show='view === "select"') See How We Stack Up Against the Competition
            transition(name='fade')
                Towers(v-if='view !== "question"')
                ScreensQuestion(v-else)
        .top
        .bottom
            img(
                v-if='view === "question" || view === "howto" || view === "select"',
                src='~assets/img/crowd-close-dark.png'
            )
            img(v-else, src='~assets/img/crowd-close.png')
        .side.left
        .side.right
        .backdrop(v-show='view === "howto" || showResult')
</template>

<script>
import { mapState } from 'vuex'
import gsap from 'gsap'
export default {
    mounted() {
        this.removeColor()
        this.screenScroll()
    },
    computed: {
        ...mapState(['view', 'currentCategory', 'showInfo', 'showResult']),
    },
    methods: {
        removeColor() {
            gsap.to('.inside-screen #beams-shape svg', {
                fill: '#fdfff5',
                opacity: 0.65,
                duration: 2,
                delay: 1,
                ease: 'power2.out',
            }),
                gsap.to('.inside-screen #beams-glow svg', {
                    opacity: 0,
                    duration: 2,
                    delay: 1,
                    ease: 'power2.out',
                })
        },
        screenScroll() {
            gsap.to('.inside-screen .screen.background', {
                backgroundPositionX: '100%',
                duration: 32,
                yoyo: true,
                repeat: 1,
                ease: 'none',
            })
        },
    },
}
</script>

<style lang='sass' scoped>
.inside-screen
    @include full
    background: #031323
    .view
        display: grid
        grid-template-columns: 0.5fr 4fr 0.5fr
        grid-template-rows: 0 minMax(500px, 1.5fr) 1fr
        width: 100%
        height: 100vh
        max-height: 1150px
        .center
            position: relative
            grid-area: 2 / 2 / 3 / 3
            .screen
                position: absolute
                width: 100%
                height: 100%
                background-size: 100% 100%
                &.shdw
                    background-image: url('~assets/img/screen-shadow2.png')
                    z-index: 5
                &.grid
                    background-image: url('~assets/img/screen-grid-dark2.png')
                    background-size: 65%
                    opacity: 0.5
                    z-index: 6
                &.background
                    background-image: url(~assets/img/screen-1.jpg)
                    background-size: 175%
                    background-position: 25% 0
                    opacity: 0.75
                    .topbar
                        width: 100%
                        height: 145px
                        font-size: 2.25rem
                        background-color: $x-purple
                &.title
                    @include flex-center
                    width: 100%
                    height: 145px
                    font-size: 4.25rem
                    top: 0
                    z-index: 13
                &.below
                    @include flex-center
                    @include x-font
                    width: 100%
                    top: 145px
                    height: 80px
                    padding-top: 10px
                    letter-spacing: 1px
                    font-size: 2.25rem
                    text-transform: uppercase
                    font-weight: 400
                    background: transparentize($x-blue, 0.85)
                    z-index: 13
                    span
                        @include x-font-bold
                        font-size: 2.75rem
                &.border
                    border: 2px solid
                    z-index: 5
                    &.glow
                        filter: url(#glow)
        .top
            grid-area: 1 / 2 / 2 / 3
            position: relative
            background-image: url('~assets/img/bg-blue.jpg')
            background-size: 58%
            background-position: 1px 3px
            &:after
                content: ''
                position: absolute
                width: 100%
                height: 100%
                background-image: url('~assets/img/bg-blue-glow.png')
                background-size: 850px
                background-position: -1px 0px
                filter: url(#glow2)
                opacity: 0.2
                // animation: glowFade3 8s infinite
        .bottom
            grid-area: 3 / 1 / 4 / 4
            background-image: url('~assets/img/bg-stage.png')
            background-size: cover
            img
                width: 100%
                position: absolute
                height: auto
                bottom: 0
                z-index: 12
        .side
            position: relative
            background-image: url('~assets/img/bg-blue.jpg')
            background-size: 1400px
            background-position: 1px 0px
            &.left
                grid-area: 1 / 1 / 3 / 2
            &.right
                grid-area: 1 / 3 / 3 / 4
            &:after
                content: ''
                position: absolute
                width: 100%
                height: 100%
                background-image: url('~assets/img/bg-blue-glow.png')
                background-size: 1400px
                background-position: -1px 0px
                filter: url(#glow2)
                opacity: 0.2
                // animation: glowFade3 8s infinite
        > div
            @include flex-center
    .backdrop
        @include full
        background: transparentize(darken($tt-blue, 8%), 0.35)
        top: 0
        z-index: 14
    @media (max-width:1200px)
        .view .center .screen.below
            height: 120px
@media (max-width: 745px)
    .inside-screen
        .view
            .center
                .screen
                    &.title
                        font-size: 3.75rem
                    &.below
                        font-size: 1.75rem
                    &.background
                        background-size: cover !important
            .towers-screen
                min-width: 620px
                margin-bottom: -30%
                div
                    width: 30%
        &.question
            .view
                grid-template-columns: 0 4fr 0
                grid-template-rows: 0 minMax(1000px, 3fr) 1fr
@media (max-height: 600px)
    .inside-screen
        .view
            .center
                top: -30%
</style>
