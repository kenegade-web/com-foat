<template lang='pug'>
.inside-screen
    transition(name='fade')
        HowTo(v-show='view === "howto"')
    transition(name='fade')
        Info(v-show='showInfo')
    .view
        .center
            .screen.shdw
            .screen.grid
            .screen.border(:class='currentCategory')
            .screen.border.glow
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
        .backdrop(v-show='view === "howto"')
</template>

<script>
import { mapState } from 'vuex'
import gsap from 'gsap'
export default {
    mounted() {
        this.removeColor()
    },
    computed: { ...mapState(['view', 'currentCategory', 'showInfo']) },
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
    },
}
</script>

<style lang='sass' scoped>
.inside-screen
    @include full
    .view
        display: grid
        grid-template-columns: 0.5fr 4fr 0.5fr
        grid-template-rows: 0 1.5fr 1fr
        width: 100%
        height: 100vh
        max-height: 1150px
        .center
            position: relative
            grid-area: 2 / 2 / 3 / 3
            background: lighten($tt-gray, 10)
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
                &.border
                    border: 2px solid
                    animation: colors 8s infinite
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
                animation: glowFade3 8s infinite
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
                animation: glowFade3 8s infinite
        > div
            @include flex-center
    .backdrop
        @include full
        background: transparentize(darken($tt-blue, 8%), 0.35)
        top: 0
        z-index: 14
</style>