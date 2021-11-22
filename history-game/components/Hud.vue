<template lang='pug'>
.hud-screen(:class='[view]')
    template()
        .button.main(:class="{'end': view == `result`}")
            button(@click='handleButton', :class="{'invisible': this.showOptions || view == `result`}").fade-enter.fade-enter-active {{buttonText}}
            button(@click="endButtons('restart')", v-if="view === 'result'", class="-ml-24").mx-3.end-button.fade-enter.fade-enter-active {{data.questions.results[result].button1}}
            button(@click="endButtons('modal')", v-if="view === 'result'").mx-3.end-button.fade-enter.fade-enter-active {{data.questions.results[result].button2}}
        h3.tune-in.bg-yellow-400.text-black(class="md:w-3/4 xl:w-auto" v-if="currentCategory === 'category-1' && view === 'questions'") Watch The Toys That Built America 9PM EST on The HISTORY<sup>&reg;</sup> Channel or anytime On Demand.
</template>

<script>
import { mapState } from 'vuex'
import gsap from 'gsap'
export default {
    computed: {
        ...mapState([
            'data',
            'view',
            'currentCategory',
            'currentQuestion',
            'showResponse',
            'showResult',
            'showOptions',
            'buttonText',
            'gameOver',
            'result'
        ]),
    },
    methods: {
        handleButton(event) {
            const el = event.target
            el.classList.remove('fade-enter-active')
            setTimeout(() => {
                this.handleButtonText()
              }, 1000)
              setTimeout(() => {
                el.classList.add('fade-enter-active')
              }, 3000);

            this.view === 'start'
                ? this.handleView('next-howto')
                : this.view === 'how-to'
                ? this.handleView('next-categories')
                : this.view === 'categories'
                ? (this.handleView('next-questions'), xurealEX.gameEventStart())
                : this.view === 'questions' && !this.showOptions && !this.showResponse
                ? this.$store.commit('toggleOptions')
                : this.view === 'questions' && this.showResponse && !this.gameOver
                ? this.handleView('next-questions')
                : this.view === 'questions' && this.showResponse && this.gameOver
                ? this.handleView('next-result')
                : null

            //play audio
        },
        endButtons(action) {
          if(action ==='restart'){
            this.$store.commit('handleRestart')
          } else {
            this.$store.commit('toggleModal')
          }
        },
        handleNext() {
            this.$store.commit('handleQuestion')
            this.$store.commit('toggleResponse')
        },
        handleView(val) {
          this.$store.commit('handleView', val)
        },
        handleButtonText(val) {
          let text = ''
          this.view === 'how-to'
          ? text = 'NEXT'
          : this.view === 'categories'
          ? text = 'LET\'S SAVE HISTORY'
          : this.view === 'questions'
          ? text = 'I\'M READY'
          :null
          this.$store.commit('handleButtonText', text)
        },

        handleAudio(mode, id) {
            //console.log('mode:' + mode + '; id: ' + id)
            // this.$store.dispatch('audio/handleAudio', {
            //     mode: mode,
            //     audioId: id,
            // })
        },
    },
}
</script>

<style lang='sass' scoped>
.hud-screen
    position: fixed
    max-width: 100%
    height: 200px
    bottom: 0
    display: flex
    flex-wrap: wrap
    justify-content: center
    width: 100%
    z-index: 100
    .button
        display: flex
        max-width: 300px
        width: 100%
        justify-content: center
        align-items: baseline
        button
            // position: absolute
            display: block
            width: 270px
            font-size: 1.3rem
            text-transform: uppercase
            padding: 1.0rem 0.5rem .9rem 0.5rem
            background: $hist-red
            z-index: 10
        &.main
            position: relative
            width: 100%
            max-width: 100%
            button
                padding: .6rem 2.5rem 0.4rem 2.5rem
                font-size: 1.8rem
                width: auto
    .tune-in
      font-size:1.3rem
      line-height: 1.2
      padding: 10px 20px
      height:45px


@media (max-width: 1370px)
    .hud-screen
        width: 74%
        .button
            max-width: 255px
            button
                width: 230px
                font-size: 1.15rem
        .tune-in
          font-size:1.3rem
          line-height: 1.2
          padding: 10px
          height:45px

@media (max-width: 1366px) and (max-height: 768px)
    .hud-screen
        height: 30%
        bottom: 0
        .button.main.end
            top: 30%
            button.end-button
                padding: 1rem 1rem .8rem 1rem
                font-size: 1.6rem
                width: auto

@media (max-width: 900px)
    .hud-screen
        width: 100%
@media (max-width: 768px)
    .hud-screen
        height: 335px
        padding-bottom: 50px
@media (max-height: 650px)
    .hud-screen
      .button.main
          button
            padding: .33rem 1.75rem
            font-size: 1.25rem
            width: auto
@media (max-width: 745px)
    .hud-screen
        height: 30%
        bottom: 0
        .button.main
            top: 80%
        &.question
            width: 85%
            margin-right: 25%
@media (max-height: 376px)
    .hud-screen
      height: 105px
      padding-bottom: 0px
      .tune-in
        font-size:1rem
        padding: 10px
        height:40px
      .button.main
          button
            width: 310px
            font-size: 1rem
</style>
