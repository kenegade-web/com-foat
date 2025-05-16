<template lang='pug'>
.intro-module
    include ../../assets/pug/index
    #intro.intro.max-w-7xl.relative(v-if='!howto')
        header &nbsp;
        section.flex-col
            img.w-24(src="~static/img/home-icon.svg")
            h1(v-html="title")
            p.mb-8(v-html="data.subhead")
            .game-modes.w-full(v-if="multiplayer")
                button.mode(@click='selectMode("single")' :class="{ active: gameMode === 'single' }") Single Player
                button.mode(@click='selectMode("two")' :class="{ active: gameMode === 'two' }") Two Players
        footer
            button.secondary.md(@click='handleView' :class="{ disabled: gameMode === '' }") {{data.button}}
    .howto.max-w-7xl.relative(v-else)
        header
            h2(v-html="data.howto.subhead")
        section.flex
            .last-step.w-full
                .instruction-wrap.flex.mx-auto(class="w-10/12")
                  .instruction.pb-6(class="w-1/3")
                    +instruction1
                    p.mx-auto(v-html="data.howto.copy.first") 
                  .instruction.pb-6(class="w-1/3")
                    +instruction2
                    p.mx-auto(v-html="data.howto.copy.second") 
                  .instruction.pb-6(class="w-1/3")
                    +instruction3
                    p.mx-auto(v-html="data.howto.copy.third") 
                //- p.mt-8 HINT: Answering quickly is good, but answering correctly is better.
        footer
            button.secondary.sm(@click='handleView') {{data.howto.button}}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
  computed: { 
    ...mapGetters({ data: 'introData' }), 
    ...mapState(['view', 'howto', 'showForm', 'gameLive', 'title', 'gameMode', 'multiplayer']) 
  },
  methods: {
    handleView() {
          this.$store.commit('handleView')
      this.$store.dispatch('audio/handleAudio', {
          mode: 'play',
          audioId: 'click'
        })
    },
      selectMode(mode) {
        this.$store.dispatch('audio/handleAudio', {
          mode: 'play',
          audioId: 'single_click'
        })
      this.$store.commit('setGameMode', mode)
    },
  },
  watch: {
    howto(){
      if (this.howto) {
        this.$store.commit('handleAnimate', 'buttons')
      }
    }
  }
}
</script>

<style lang='sass' scoped>
.intro-module
    @include flex-center-fill
    width: 96%
    height: 100%
    header, section, footer
        @include flex-center-fill
    .intro
        display: flex
        flex-direction: column
        width: 100%
        height: 100%
        // border-bottom: 5px #f6f5fa solid
        border-radius: 20px
        z-index: 99
        section
            padding: 0.5rem
            max-width: 80%
            margin: 0 10%
            h1
                @include large-title
                text-transform: uppercase
                color: $xm-white
                -webkit-text-stroke-width: 1px
                -webkit-text-stroke-color: $xm-gray
            p
                font-weight: 400
                font-size: 1.75rem
                line-height: 1.5
                padding-top: 1rem
                color: $xm-white
        footer
            button
                align-self: flex-end
                margin-bottom: 1.5rem
    .howto
        postion: relative
        display: flex
        flex-direction: column
        // @include glowy-grad-bg
        width: 100%
        max-height: 98%
        // border-bottom: 5px #f6f5fa solid
        border-radius: 20px
        z-index: 99
        header
            color: $xm-white
        section
            padding: 0.5rem
            max-width: 98%
            margin: 0 auto
            min-height: 420px
            z-index: 10
            position: relative
            img.board
              border: 14px double #ffffff
              box-shadow: 0 0 10px #b0b0b0
              max-width: 32%
              margin-right: 4%
            div
                &.last-step
                    .instruction-wrap
                        justify-content: space-evenly
                        margin: 5vh auto
                        .instruction
                            position: relative
                            border-radius: 7px
                            background: #F4F2F9
                            margin: 0 1%
                            svg
                                position: relative
                                max-height: 300px
                            p
                                font-size: 1.3rem
                                line-height: 1.5
                                font-weight: 100
                                color: $xm-black
                                width: 90%
                p
                    font-size: 1.7rem
                    font-weight: 400
                    line-height: 1.1
                    &.title
                        // @include large-title
                        @include x-font
                        margin: 10px auto 0rem
                        font-size: max(2rem,min(3vw,4rem))
                        letter-spacing: -2px
                        color: #303030
                        font-weight: normal
        footer
            button
                align-self: flex-end
                margin-bottom: 4%
    .game-modes
        display: flex
        justify-content: center
        gap: 2rem
        margin: 2rem 0
        button.mode
            background: none
            color: $xm-white
            border: 3px solid $xm-white
            padding: 1rem 2rem
            border-radius: 15px
            font-size: 1.5rem
            transition: all 0.3s ease
            &:hover, &.active
                background: $xm-white
                color: $xm-primary
                transform: scale(1.05)
                box-shadow: 0 0 15px rgba(90, 35, 185, 0.3)

//


@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .intro-module
        .intro
            header, section, footer
                z-index: 2
            header
                max-height: 50px
            section
                padding: 0.5rem
                max-width: 70%
                margin: 0 auto
                img.mtm
                    max-width: 78%
            footer
                button
                    height: 80px
                    margin-bottom: 5%
                    line-height: 1
                    font-size: 2rem
            .accents
                z-index: 1
        .howto
            header
                img.mtm
                    max-width: 36%
                .accents
                    z-index: 1
                    &.left
                        top: 3%
                        left: 3%
            section
                padding: 0
                max-width: 94%
                min-height: auto
                margin: 2.5% auto
                div
                    margin: 0
                    padding-left: 1rem
                img.mtm
                    max-width: 78%
            footer
                height: auto
                button
                    height: 80px
                    margin-bottom: 2.5%
                    line-height: 1
                    font-size: 2rem
            .accents
                z-index: 1
                &.right
                    bottom: 3%
                    right: 2%

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .intro-module
        .intro
            header, section, footer
                z-index: 2
            header
                align-items: flex-start
                margin-top: 1rem
            section
                padding: 0
                max-width: 100%
                margin: 0
                p
                    padding: 1rem 0.5rem 0 0.5rem
                img.mtm
                    max-width: 88%
                    margin: 0 5% 0 7%
            footer
                button
                    align-self: center
                    margin-bottom: 0
                    max-width: 80%
                    height: 100px
                    line-height: 1
                    font-size: 2rem
            .accents
                z-index: 1
        .howto
            width: 100%
            height: 100%
            max-width: 95%
            max-height: 95%
            header
                height: 50%
                img.mtm
                    max-width: 88%
                    margin: 0 4% 0 8%
                    z-index: 2
                .accents
                    z-index: 1
                    &.left
                        top: 1%
                        left: 1%
            section
                flex-flow: row wrap
                padding: 0
                max-width: 100%
                margin: 0
                min-height: 420px
                img.board
                    border: 14px double #ffffff
                    box-shadow: 0 0 10px #b0b0b0
                    width: 76%
                    max-width: 100%
                    margin-right: 0
                    margin-bottom: 7.5%
                div
                    margin: 1.5rem 1.5rem 0 1.5rem
                    padding: 0.5rem 0.25rem 1.5rem 0.25rem
                    &.last-step
                        margin-left: 1.5rem
                    p
                        font-size: 1.7rem
                        font-weight: 400
                        line-height: 1.1
                        &:last-child
                            max-width: 95%
                            margin: 0 auto
                            padding: 0
            footer
                button
                    max-width: 80%
                    height: 100px
                    margin-bottom: 7.5%
                    line-height: 1
                    font-size: 2rem
            .accents
                z-index: 1
                &.right
                    bottom: 7%
                    right: 2%

</style>
