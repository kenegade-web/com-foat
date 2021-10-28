<template lang='pug'>
.outside-screen
    ScreensHowTo(v-if='view === "how-to"')
    ScreensCategories(v-if='view === "categories"')
    .view
        .top(v-if='view === "start"')
         img(src='/img/logo.svg', class="mt-32", style={maxWidth:'420px'})
        .center(v-if='view === "start"')
            .copyblock(class="w-9/12")
              p A hacker is trying to delete all the world’s history. We need you to save as many facts as you can before they’re gone. Correctly answer the following questions before these facts are lost forever. <br><br>The HISTORY® Channel, the premier destination for historical storytelling, is available with X1 and with Choice TV packages.
            .screen.shdw
            .screen.grid
            .screen.background
        .bottom
          img(src='/img/history-logo.svg', class="absolute bottom-0 left-0 ml-24 mb-24", style={maxWidth:'100px'})
</template>

<script>
import { mapState } from 'vuex'
export default {
    computed: { ...mapState(['view']) },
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
    background-image: url('/img/book-bg.jpg')
.view
    display: grid
    grid-template-columns: 1fr 2fr 1fr
    grid-template-rows: 0.2fr 1.5fr 1.75fr
    width: 100%
    height: 100vh
    max-height: 1150px
    .top
        grid-area: 1 / 2 / 2 / 3
        position: relative
        background: none
    .center
        position: relative
        grid-area: 2/1/3/4
        background: rgba(black,.75)
        .screen
            position: absolute
            width: 100%
            height: 100%
            background-size: 100% 100%
            &.shadow
                background-image: url('/img/screen-shadow.png')
                z-index: 3
            &.grid

                background-size: 65%
                opacity: 0.5
                z-index: 2
            &.background

                background-size: 150%
                background-position: 0 25%
                opacity: 0.75
                z-index: 1
    .copyblock
        @include x-font
    .bottom
        grid-area: 3 / 1 / 4 / 4
        grid-template-columns: 1fr 2fr 1fr
        grid-template-rows: 0.2fr 1.5fr 1.75fr
        background-size: cover

    .side
        position: relative

        background-size: 1014px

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

                // animation: glowFade3 8s infinite
@media (max-width: 745px)
    .view
        display: grid
        grid-template-rows: 1fr 2.5fr 2.5fr
</style>
