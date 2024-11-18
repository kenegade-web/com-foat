<template lang='pug'>
.modal-module(:class='[`current-${current}`, {outro}, {"step-2": complete[1]}, {"step-3": complete[7] }]' :style='modalSize')
    include ../assets/pug/index
    //- CURRENT  1-smartbaord 2-computer 3-fax 4-phone 5-keyboard 6-light 7-paper 8-garbage 9-postit 10-poster
    //- COMPLETE 1-wifi 2-speed 3-asecurity 4-mobile 5-support 6-connection 7-paper
    header
        .close(@click='closeModal')
        span(v-if='current < 7')
            h1(v-html='data[current].title')
        span(v-if='current === 1')
            p(v-html='data[current].text')
        span(v-if='current === 2')
            span(v-if='complete[1]')
                p(v-html='data[current].text')
        span(v-if='current === 3')
            span(v-if='complete[7]')
                p(v-html='data[current].text')
        span(v-if='current === 4')
            span(v-if='complete[1]')
                p.info(v-html='data[current].text')
        span(v-if='current === 5')
            span(v-if='complete[1]')
                p(v-html='data[current].text')
        span(v-if='current === 6')
            p(v-html='data[current].text')
    section
        .checked
            img(src='img/icon-complete.svg')
        span(v-if='current === 2')
            span.mini(v-if='complete[1]')
                img(:src='`img/${data[current].image}`')
                MinisMatch
            img(v-else :src='`img/${data[current].image2}`')
        span.w-full(v-else-if='current === 3')
            span.mini(v-if='complete[7]')
                p.tally(v-html='`<strong>${pickRight.length - 1}</strong>&nbsp;/ 5`' :class='{complete: wonPick}')
                template(v-if='wonPick')
                    .result
                        p(v-html='data[current].response')
                template(v-else)
                    +pickGame
            img(v-else :src='`img/${data[current].image2}`')
        span.w-full(v-else-if='current === 4')
            template(v-if='wonPhone')
                .result
                    p(v-html='data[current].response')
            template(v-else)
                span.mini(v-if='complete[1]')
                    +phoneGame
                span(v-else)
                    img(:src='`img/${data[current].image2}`')
        span(v-else-if='current === 5')
            img(v-if='complete[1]' :src='`img/${data[current].image}`')
            img(v-else :src='`img/${data[current].image2}`')
        span(v-else-if='current === 6')
            img.light-on(:src='`img/${data[current].image2}`')
            img(:src='`img/${data[current].image}`')
        span(v-else-if='current === 9')
            span(v-if='carl === 2')
                img(:src='`img/${data[current].image}`')
            span(v-if='carl === 4')
                img(:src='`img/${data[current].image2}`')
            span(v-if='carl === 6')
                img(:src='`img/${data[current].image3}`')
        span(v-else)
            img(:src='`img/${data[current].image}`')
    footer
        span(v-if='current === 1')
            span
                p(v-html='data[current].alt')
        span(v-else-if='current === 2')
            span(v-if='complete[1]')
                p.info(v-html='data[current].game.copy')
            span(v-else)
                p(v-html='data[current].alt')
        span(v-else-if='current === 3')
            span(v-if='complete[7]')
                p.info(v-html='data[current].game.copy')
            span(v-else)
                p(v-html='data[current].alt')
        span(v-else-if='current === 4')
            span(v-if='complete[1]')
                p.hint(v-html='data[current].response2' :class='{active: wrongPhone}')
                p.info(v-html='data[current].game.copy')
            span(v-else)
                p(v-html='data[current].alt')
        span(v-else-if='current === 5')
            span(v-if='!complete[1]')
                p(v-html='data[current].alt')
        span(v-else-if='current === 7')
            span
                p(v-html='data[current].text')
        span(v-else-if='current === 8')
            span
                p(v-html='data[current].text')
    .overlay(@click='closeModal')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ data: 'taskData' }), ...mapState(['modalSize', 'modal', 'current', 'complete', 'outro', 'carl', 'pickRight', 'wonPick', 'wonPhone', 'wrongPhone', 'dismissRound']) },
    mounted() {
        this.getSize()
    },
    watch: {
        wonPick(val) {
            this.$store.commit('handleComplete', 'correct')
        }
    },
    methods: {
        closeModal(e) {
            if (e.srcElement.className === 'overlay' || e.srcElement.className === 'close') {
                this.dismissRound ? (this.$store.dispatch('endRound'),
                    setTimeout(() => {
                        this.$store.commit('handleDismissRound', false)
                        this.$store.dispatch('postScore')
                    }, 1000)) : this.modal && this.$store.commit('handleModal')
            }
        },
        getSize() {
            let box = document.querySelector('.game-module #board #image')
            let init = box.getBoundingClientRect()

            this.$store.commit('setBoardSize', [init.width, init.height])

            window.addEventListener('resize', () => {
                let size = box.getBoundingClientRect()
                this.$store.commit('setBoardSize', [size.width, size.height])
            })
        }
    },
}
</script>

<style lang='sass' scoped>
.modal-module
    @include flex-center-absolute
    flex-flow: column
    justify-content: space-around
    // min-height: 525px !important
    // border-radius: 3rem
    border: 8px solid $cb-white
    box-shadow: 0 0 12px transparentize($cb-primary, 0.5 )
    padding: 0 2.5%
    background: url('~static/img/spooky/cobweb.png') transparentize($cb-primary, 0.03 )
    // background: transparentize($cb-primary, 0.03 )
    z-index: 100
    opacity: 0 // gsap
    header, section, footer
        @include flex-center
        font-family: montserrat, sans-serif
        font-size: 1.18rem
        line-height: 1.18
        width: 100%
        color: $cb-white
        z-index: 100
        p:nth-child(2)
            font-weight: 500
            margin-top: 10px
    header
        flex-flow: column
        padding: 0.75rem 0.25rem 0.25rem 0.25rem
        color: $cb-secondary
        z-index: 101
        h1
            font-family: XReg, sans-serif
            font-size: 2.25rem
            margin-bottom: 1rem
        .close
            content: url(~/static/img/icon-close.svg)
            position: absolute
            width: 38px
            top: 10px
            right: 9px
            cursor: pointer
    section
        height: 50%
        border-radius: 2.5rem
        overflow: hidden
        position: relative
        img
            margin-top: 75px
            &.light-on
                position: absolute
                opacity: 0
        .checked
            @include flex-center
            position: absolute
            width: 100%
            height: 100%
            pointer-events: none
            background-color: rgba(255,255,255,0)
            z-index: 2
            img
                width: 100%
                height: 100%
                margin-top: auto !important
                position: absolute
                opacity: 0
        .mini
            display: flex
            position: relative
        .result
            @include flex-center
            width: 100%
            height: 350px
            font-size: 1.5rem
            font-weight: 500
            color: $cb-primary
            background: white
        .tally
            position: absolute
            left: 4%
            bottom: 8%
            z-index: 2
            height: 38px
            width: 100px
            display: flex
            align-items: center
            justify-content: center
            padding-top: 0.25rem
            border-radius: 0.75rem
            font-family: XBold, sans-serif
            font-size: 1.6rem
            font-weight: 600
            background: $cb-primary
            color: white
            &.complete
                color: $cb-secondary
    footer
        padding: 0.75rem 0.25rem 0.75rem 0.25rem
        flex-flow: column
        button
            min-width: 250px
            margin: 1rem
        .buttons
            width: 100%
            button
                min-width: 48%
        p
            font-weight: 600
            &.info
                margin-right: -33px
                margin-top: 20px
                max-width: 700px
                &:before
                    content: url(~/static/img/icon-info.svg)
                    position: absolute
                    margin-left: -33px
                    margin-top: -3px
                    width: 25px
                    height: 25px
    .overlay
        position: fixed
        width: 100%
        height: 100%
        z-index: 99
        cursor: pointer
    &.current-7, &.current-8, &.current-9, &.current-10
        section
            height: auto
            img
                margin-top: 0
    &.current-2
        section
            img
                margin-top: 25px
        &.step-2
            header
                p
                    font-size: 1.17
                    line-height: 1.16
                    margin-top: -10px
                    margin-bottom: 5px
            section
                height: 54%
            img
                margin-top: 0
                max-width: 110%
                margin-left: -6.5%
    &.current-3
        section
            img
                margin-top: -50px
            #pick-game
                margin-top: 50px
        &.step-3
            header
                p
                    width: 106%
                    margin-left: -3%
                    margin-top: -2%
            section
                width: 80%
                height: 58%
                .mini
                    flex-flow: column
            footer
                margin-top: -2%
            #pick-game
                margin-top: -35px
    &.current-4
        section
            #phone-game
                margin-top: 50px
        &.step-2
            footer
                p:first-child
                    font-weight: 400
                p.hint
                    opacity: 0
                    height: 15px
                    transition: opacity, height 0.35s ease
                    &.active
                        height: 35px
                        opacity: 1
    &.current-6
        section
            height: 60%
            img
                margin-top: -50px
    &.outro
        opacity: 0 !important
@media (max-height: 650px)
    .modal-module
        width: 57% !important
        height: 77% !important
        padding-bottom: 1rem
        &.current-2
            &.step-2
                padding-bottom: 0.15rem
                header
                    h1
                        font-size: 2rem
                    p
                        font-size: 1.05rem
                        line-height: 1.05
                        margin-top: -15px
                        margin-bottom: 5px
                footer
                    p
                        font-size: 1.05rem
                        line-height: 1.05
                        margin: 0

</style>
