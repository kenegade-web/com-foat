<template lang='pug'>
.game-module
    include ../../assets/pug/index
    //- Transition(name='fade')
    .caddy(v-if='caddy')
        .title
            span
        .copy
            span(v-html='data.tip')
        .next
            button.primary(v-if='correct' @click='handleCaddyNext' ) Next Hole
    .game-board(:class='{long: data.options?.length > 5}')
        header
            span.boldest(v-html='`Hole ${data.id}&nbsp;`')
            span(v-html='` <span id="yards">${data.yards} Yards</span> | Par ${data.par}`')
            span(v-html='`Par ${data.par}`')
        Transition(name='fade')
            .modal(v-if='modal' :class='{correct}')
                .title
                    span(v-if='!correct' v-html='data.wrong[swings === 0 ? 0 : swings - 1]')
                .result
                    img.wrong-x(v-if='!correct' src='img/cb9-wrong.svg')
                    span(v-if='correct' v-html='data.right[swings === 0 ? 0 : swings - 1]')
                    p(v-if='correct' v-html='data.response')
                .next
                    button.primary(v-if='!correct' @click='handleModal') Try Again
                    button.primary(v-if='correct' @click='handleNext' ) {{ question === 9 ? "Finish" : "Next Hole" }}
        section.bg-white(v-bind:style="{'background':`url(img/cb9-hole-${data.id}.png) no-repeat`}")
            .question
                .copy
                    span(v-html='data.text')
                .hole
                    img.lg-d-none(:src='`img/cb9-hole-${data.id}.png`')
            .options
                button(v-for='(option, i) in data.options' @click='handleAnswer' :data-choice="option" :data-option='i' v-html='option')

        footer
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ data: 'questionData' }), ...mapState(['view', 'modal', 'correct', 'question', 'swings', 'modal', 'correct', 'buffered', 'caddy', 'mobile']) },
    watch: {
        buffered(val) {
            if (val === true) {
                this.$nextTick(() => {
                    if (this.view !== 'intro') {
                        setTimeout(() => {
                            this.$store.commit('handleQuestion')
                            const all = this.$el.querySelectorAll('.options button')
                            all.forEach((el) => el.classList.remove('disabled', 'correct', 'incorrect'))
                        }, 500)
                    }
                })
            }
        }
    },
    methods: {
        handleAnswer(event) {
            +event.target.dataset.option === this.data.correct
                ? (this.$store.commit('handleAnswer', true), event.target.classList.add('correct'),
                    setTimeout(() => {
                        this.$store.commit('handleModal', true)
                    }, 1050))
                : (this.$store.commit('handleAnswer', false), event.target.classList.add('incorrect'),
                    setTimeout(() => {
                        event.target.classList.add('disabled')
                        this.$store.commit('handleModal', true)
                        this.$store.commit('handleAnimate', 'wrong')
                    }, 1050))

            this.$store.commit('handleFreeze', { val: true, time: 2000 })

            // setTimeout(() => this.$store.commit('handleResponse', true), 2000)

            ///SET UP ANALYTICS
            // this.$store.commit('GA_DATAHANDLE', {
            //     question: this.data.text,
            //     choice: event.target.dataset.choice,
            //     category: 'Love That Mobile | ' + 'Category: ' + this.category,
            //   }

        },
        handleModal() {
            this.$store.commit('handleModal', false)
        },
        handleNext() {
            if (this.question === 2 || this.question === 4 || this.question === 6) {
                this.$store.commit('handlePreNext', true)
                setTimeout(() => {
                    this.$store.commit('handleCaddy', true)
                }, 1250)
            } else if (this.question === 9) {
                this.$store.commit('handlePreNext', true)
                setTimeout(() => {
                    this.$store.commit('handleView')
                }, 1250)

            } else {
                this.$store.commit('handlePlayVideo', true)
                this.$store.commit('handlePreNext', true)
                setTimeout(() => {
                    this.$store.commit('handleSwings', 0)
                }, 1250)
            }
            this.handleModal()
            this.$store.commit('setFreeze', true)

        },
        handleCaddyNext() {
            this.$store.commit('handleCaddy', false)
            this.$store.commit('handlePlayVideo', true)
            this.$store.commit('handlePreNext', true)

            setTimeout(() => {
                this.$store.commit('handleSwings', 0)
            }, 1250)
            this.handleModal()
            this.$store.commit('setFreeze', true)
        },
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
    max-width: 1000px
    .game-board
        @include flex-center-fill
        flex-flow: column
        max-height: 500px
        background: $cb-white
        header, section, footer
            @include flex-center-fill
        header
            height: 12.5%
            min-height: 68px
            width: 100%
            padding: 1% 0 0.5% 0
            // background: $cb-tertiary
            background: linear-gradient(90deg, $cb-tertiary, $cb-light, $cb-tertiary)
            span
                @include x-font-bold
                color: $cb-white
                text-transform: uppercase
                &.boldest
                    font-weight: 900
                &:nth-child(2), &:nth-child(3)
                    position: absolute
                    right: 38px
                    font-size: 1.5rem
                    font-weight: 300

        section
            height: 85%
            width: 94%
            padding-top: .5%
            position: relative
            background-repeat: no-repeat
            .question
                display: flex
                flex-flow: column
                justify-content: flex-start
                width: 60%
                height: 100%
                font-size: 1.2rem
                font-weight: 400
                line-height: 1.3
                text-align: left
                .copy
                    @include flex-center
                    align-items: flex-start
                    container-type: inline-size
                    height: 30%
                    padding: 1rem 2rem 8rem 0
                    // padding: 1rem 2rem 1rem 0
                    text-align: left
                    background: linear-gradient(180deg, white 85%, transparent)
                    span
                        // font-size: 1.7cqh
                .hole
                    @include flex-center
                    align-items: flex-start
                    height: 70%
                    img
                        max-height: 100%
                        display: none
            .options
                @include flex-center
                flex-flow: column
                justify-content: flex-start
                align-self: flex-start
                padding-top: 1rem
                width: 40%
                height: 90%
                max-height: 380px
                button
                    max-width: 98%
                    color: $cb-primary
                    border-color: $cb-primary
                    border-radius: 8px
                    font-size: 1rem
                    padding-left: 0.4rem
                    padding-right: 0.4rem
                    margin-top: 0.5rem
                    font-weight: 500
                    &:first-child
                        display: none
                    &:nth-child(2)
                        margin-top: 0
                    &:hover
                        color: $cb-white
                        background: $cb-primary
                        border-color: $cb-light
        footer
            height: 2.5%
        .modal
            @include flex-center-absolute
            flex-flow: column
            width: 100%
            height: calc(100% - 68px)
            max-width: 1000px
            max-height: calc(500px - 68px)
            margin-top: calc(68px + 0.75%)
            background: rgb(255 255 255 / 96%)
            z-index: 100
            .title
                @include flex-center
                @include x-font-bold
                text-transform: uppercase
                height: 10%
                width: 100%
                padding-top: 5%
                line-height: 1
            .result
                @include flex-center
                flex-flow: column
                height: 70%
                width: 100%
                img
                    max-height: 70%
                    width: 70%
                p
                    font-size: 1.5rem
                    font-weight: 300
                    line-height: 1.55
                    max-width: 80%
                span
                    background: $cb-secondary
                    margin-bottom: 3%
                    width: 80%
                    padding: 1rem
                    border: 2px solid $cb-primary
                    border-radius: 8px
                &.miss
                    span
                        background: transparent
            .next
                @include flex-center
                height: 20%
                width: 100%
                padding-bottom: 5%
            &.correct
                .title
                    height: 5%
                .result
                    height: 75%
                    justify-content: flex-start
                    span
                        @include x-font-bold
                        letter-spacing: 1.5px
                        text-transform: uppercase
                        line-height: 1.2
    .caddy
        @include flex-center-fill
        position: absolute
        flex-flow: column
        margin-top: 5%
        height: 95%
        width: 90%
        max-height: 400px
        max-width: 700px
        background: rgb(0 0 0 / 80%)
        // border-radius: 38px
        border: 4px solid lightgreen
        color: white
        font-weight: 200
        &:before
            content: ''
            width: 230px
            height: 230px
            background-image: url(~static/img/cb9-caddyhack.svg)
            background-size: contain
            background-repeat: no-repeat
            position: absolute
            top: -137px
        .title, .next, .copy
            width: 100%
        .title
            padding: 2% 0 3% 0
            height: 15%
            // text-transform: uppercase
            // color: white
        .copy
            @include flex-center
            height: 60%
            width: 88%
            font-size: 1.45rem
            line-height: 1.35
        .next
            height: 30%
            button
                pointer-events: all !important
                background: transparentize(lightgreen, 0.3)
                border-color: lightgreen
                font-weight: 600
                // border-radius: 12px
//

// @media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
//     .game-module
@media only screen and (max-height: 650px) and (min-width: 1000px)
.game-module
        .game-board
            section
                .options
                    height: 100%

@media (max-width: 980px)
    .game-module
        .game-board
            header
                span
                    &:nth-child(2)
                        display: inline-block
                    &:nth-child(3)
                        display: none
            section
                background: white !important
                flex-flow: column
                .question
                    width: 100%
                    height: 60%
                    flex-flow: row
                    .copy
                        width: 60%
                        height: auto
                        font-size: 1.5rem
                        align-items: center
                        padding: initial
                    .hole
                        width: 40%
                        height: 160%
                        img
                          display: block
                .options
                    width: 100%
                    height: 40%
                    flex-flow: row wrap
                    button
                        max-width: 48%
                        margin-top: 0
            &.long
                max-height: 535px
                section
                    .question
                        height: 45%
                        .copy
                            height: auto
                        .hole
                            width: 40%
                    .options
                        height: 55%

@media (max-width: 690px)
    .game-module
        .game-board
            max-height: 100%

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
                        max-width: 98%
            footer
                height: 100%
            &.long
                max-height: 100%
                section
                    .question
                        height: 45%
                        .copy
                            height: auto
                        .hole
                            width: 40%
                    .options
                        height: 55%

            .modal
                max-height: calc(100% - 68px)
                .result
                    height: 100%
                &.correct
                    .result
                        span
                            width: 92%
                .next
                    button
                        max-width: 65%
        .caddy
            max-height: 80%
            margin-top: 15%
            .copy
                font-size: 1.65rem
            .next
                button
                    max-width: 350px
@media only screen and (min-device-width: 320px) and (max-device-width: 767px) and (orientation: portrait)
    .game-module
        .game-board
            @include flex-center-fill
            width: 92%
            max-height: 100%
            background: $cb-white
            overflow: hidden
            header
                height: 100%
                max-height: 88px
                span
                    font-size: 2.5rem
                    &:nth-child(2)
                        display: none
                    &:nth-child(3)
                        display: inline-block
            section
                height: 100%
                .question
                    .copy
                        font-size: 1.75rem
                        padding-left: 1rem !important
                        align-items: center
                    .hole
                        align-items: center
                .options
                    button
                        height: 90px
                        font-size: 1.4rem !important
                        margin-bottom: 0.5rem
            footer
                height: 25%
            &.long
                max-height: 100%
                section
                    .modal
                        height: 100%
                    .options
                        height: 100%
                        max-height: 100%
            .modal
                width: 92%
                max-height: calc(100% - 88px)
                margin-top: calc(88px + 0.75%)
                .title
                    line-height: 1.2
                .result
                    height: 100%
                    img
                        max-width: 60%
                &.correct
                    .result
                        span
                            margin: 1rem 0 15% 0
                            width: 92%
                        p
                            font-size: 2rem
                .next
                    button
                        height: 90px
                        max-width: 88%
                        font-size: 1.65rem !important
                        margin-bottom: 0.5rem
        .caddy
            max-height: 80%
            .copy
                font-size: 1.85rem
                line-height: 1.5
            .next
                button
                    height: 90px
                    max-width: 80%
                    font-size: 1.65rem !important
                    margin-bottom: 0.5rem
</style>
