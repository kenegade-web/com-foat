<template lang='pug'>
.outside-screen
    transition(name="slide-fade")
      ScreensFacts(v-if="showModal")
    ScreensHowTo(v-if='view === "how-to"')
    ScreensCategories(v-if='view === "categories"')

    .view
        .top(v-if='view === "start" || view === "result"')
         img(src='img/logo.svg', class="logo")
        .center(v-if='view === "start" || view === "result"')
            .copyblock(class="w-9/12")
              h3.font-bold.text-yellow-400 {{data.edition}}
              p.px-12.mb-4(v-html='data.copyblocks.intro' v-if='view === "start"')
              .results(v-if='view === "result"')
                h3.capitalize You got {{currentScore}} correct and  earned {{miles}} miles
                h2.text-yellow-400(v-html='data.questions.results[result].head')
                p.max-w-4xl.mx-auto(v-html='data.questions.results[result].subhead')
            //- .screen.shdw
            //- .screen.background
        .bottom
          img(src='img/history-logo.svg', class="history-logo absolute", style={maxWidth:'100px'})
</template>

<script>
import { mapState } from 'vuex'
export default {
    computed: { ...mapState(['view','data','result', 'miles', 'currentScore','gameOver','showModal']) }
}
</script>

<style lang='sass' scoped>

.slide-fade-enter-active
  transition: all .3s ease

.slide-fade-leave-active
  transition: all .3s cubic-bezier(1.0, 0.5, 0.8, 1.0)

.slide-fade-enter, .slide-fade-leave-to
  transform: translateY(100px)
  opacity: 0
.logo
  max-width:420px
  margin-top:7rem
.outside-screen
    @include full
    background-image: url('~assets/img/space-bg.jpg')
    background-size: cover
.view
    display: grid
    grid-template-columns: 1fr 2fr 1fr
    grid-template-rows: 0.2fr 1.5fr 1.75fr
    width: 100%
    height: 100vh
    max-height: 1150px
    h2
      font-size: 3.75rem
    h3
      font-size: 2.75rem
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
    .history-logo
      bottom: 0
      left: 0
      //width:75px
      margin-left: 6%
      margin-bottom: 6%

                // animation: glowFade3 8s infinite
@media (max-width: 745px)
    .view
        display: grid
        grid-template-rows: 1fr 2.5fr 2.5fr

@media (max-width: 1366px) and (max-height: 768px)
    .history-logo
      bottom: 0
      left: 0
      //width:75px
      margin-left: 6%
      margin-bottom: 15%
    .logo
        max-width:200px
        margin-top:3rem
    .view
      h2
        font-size: 2.45rem
      h3
        font-size: 2.85rem


@media (max-height: 375px)
    .logo
        max-width:200px
        margin-top:1rem
    .view
      h2
        font-size: 1.5rem
      h3
        font-size: 1.75rem
    .history-logo
      top: 0
      left: 0
      width:75px
      margin-left: 15px
      margin-top: 15px

@media (max-height: 550px)
    .logo
        max-width:200px
        margin-top:1.5rem
    .view
      h2
        font-size: 2.75rem
      h3
        font-size: 2.25rem
    .copyblock
      font-size: 1.15rem
    .history-logo
        top: 0
        left: 0
        width:55px
        margin-left: 15px
        margin-top: 15px


@media (max-height: 800px)
    .logo
        max-width:280px
        margin-top:4.5rem
    .view
      h2
        font-size: 2.75rem
      h3
        font-size: 2.25rem
    .copyblock
      font-size: 1.55rem
    .history-logo
        bottom: -30px
        left: 0
        width:75px
        margin-left: 15px
        margin-top: 15px

</style>
