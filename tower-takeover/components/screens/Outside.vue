<template lang='pug'>
.outside-screen
    transition(name='fadeOut')
        .view.outside(v-show='!showIntro')
            .top
            .center
                .screen.shdw
                .screen.grid
                .screen.border
                .screen.border.glow
                Towers
            .bottom
                button(@click='zoomIn') Take The Towers
                button.glow Take The Towers
                Stadium.stage
            .side.left
            .side.right
    transition(name='fadeIn')
        .view.inside(v-show='showIntro')
            .top
            .center
                .screen.shdw
                .screen.grid
                .screen.glow
                Towers
            .bottom
                img(src='~assets/img/crowd-close.png')
            .side.left
            .side.right
</template>

<script>
import gsap from 'gsap'
import { mapState } from 'vuex'
export default {
    mounted() {
        this.$parent.preloadImages(['crowd-close.png', 'bg-stage.png'])
    },
    computed: { ...mapState(['showIntro']) },
    methods: {
        zoomIn() {
            gsap.to('.view.outside', {
                scale: 1,
                y: '11.8%',
                duration: 2.5,
                scale: 1.61,
                ease: 'circ.out',
                // ease: 'expoScale(1, 1.65. power2.inOut)',
                onComplete: () => {
                    this.handleView('next-intro')
                },
            })
            gsap.to('.stage', {
                y: '-3%',
                width: '80%',
                duration: 2.5,
                ease: 'circ.out',
            })
        },
        handleView(val) {
            this.$store.commit('handleView', val)
        },
    },
}
</script>

<style lang='sass' scoped>
.outside-screen
    position: relative
    width: 100%
    height: 100%
.view
    display: grid
    grid-template-columns: 1fr 2fr 1fr
    grid-template-rows: 0.2fr 1.5fr 1.75fr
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
            &.shadow
                background-image: url('~assets/img/screen-shadow.png')
            &.grid
                background-image: url('~assets/img/screen-grid-dark.png')
                background-size: 65%
            &.border
                border: 2px solid
                animation: colors 8s infinite
                &.glow
                    filter: url(#glow)
    .top
        grid-area: 1 / 2 / 2 / 3
        position: relative
        background-image: url('~assets/img/bg-blue.jpg')
        background-size: 850px
        background-position: -1px 0px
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
        button
            position: absolute
            border: 6px solid
            text-transform: uppercase
            border-radius: 50px
            padding: 1rem 2.5rem 0.8rem 2.5rem
            margin-top: 8%
            animation: colors 8s infinite
            background: transparentize($tt-black, 0.8)
            z-index: 10
            &.glow
                filter: url(#glow)
                pointer-events: none
    .side
        position: relative
        background-image: url('~assets/img/bg-blue.jpg')
        background-size: 850px
        background-position: 1px 0px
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
        &.left
            grid-area: 1 / 1 / 3 / 2
        &.right
            grid-area: 1 / 3 / 3 / 4
    > div
        @include flex-center
    &.inside
        grid-template-columns: 0.5fr 4fr 0.5fr
        grid-template-rows: 0 1.6fr 1fr
        .bottom
            img
                width: 100%
                position: absolute
                height: auto
                bottom: 0
                z-index: 4
        .top
            background-size: 58%
            background-position: 1px 3px
        .side
            position: relative
            background-image: url('~assets/img/bg-blue.jpg')
            background-size: 1400px
            background-position: 1px 0px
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
</style>