<template lang='pug'>
.outside-screen
    .view
        .top
        .center
            .screen.shdw
            .screen.grid
            .screen.border
            .screen.border.glow
            .screen.background
            Towers
        .bottom
            Stadium
        .side.left
        .side.right
</template>

<script>
export default {
    mounted() {
        this.$parent.preloadImages([
            'crowd-close.png',
            'bg-stage.png',
            'screen-1.jpg',
        ])
    },
}
</script>

<style lang='sass' scoped>
.outside-screen
    @include full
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
                z-index: 3
            &.grid
                background-image: url('~assets/img/screen-grid-dark2.png')
                background-size: 65%
                opacity: 0.5
                z-index: 2
            &.background
                background-image: url(~assets/img/screen-1.jpg)
                background-size: 150%
                background-position: 0 25%
                opacity: 0.75
                z-index: 1
            &.border
                border: 2px solid
                // animation: colors 8s infinite
                z-index: 2
                opacity: 0.5
                &.glow
                    filter: url(#glow)
                    opacity: 1
    .top
        grid-area: 1 / 2 / 2 / 3
        position: relative
        background-image: url('~assets/img/bg-blue.jpg')
        background-size: 1014px
        background-position: 0px 0px
        &:after
            content: ''
            position: absolute
            width: 100%
            height: 100%
            background-image: url('~assets/img/bg-blue-glow.png')
            background-size: 1014px
            filter: url(#glow2)
            opacity: 0.2
            // animation: glowFade3 8s infinite
    .bottom
        grid-area: 3 / 1 / 4 / 4
        background-image: url('~assets/img/bg-stage.png')
        background-size: cover
    .side
        position: relative
        background-image: url('~assets/img/bg-blue.jpg')
        background-size: 1014px
        &:after
            content: ''
            position: absolute
            width: 100%
            height: 100%
            background-image: url('~assets/img/bg-blue-glow.png')
            background-size: 1014px
            background-position: 1px 0
            filter: url(#glow2)
            opacity: 0.2
            // animation: glowFade3 6s infinite
        &.left
            grid-area: 1 / 1 / 3 / 2
            background-position: 1px 0
        &.right
            grid-area: 1 / 3 / 3 / 4
            background-position: -1px 0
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
                opacity: 0.2
                // animation: glowFade3 8s infinite
@media (max-width: 745px)
    .view
        display: grid
        grid-template-rows: 1fr 2.5fr 2.5fr
</style>