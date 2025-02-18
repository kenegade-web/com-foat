<template lang='pug'>
.modal-module(:class='[`current-${current}`,  {"step-3": complete[7] }]' :style='modalSize')
    include ../assets/pug/index
    header
        .close(@click='closeModal')
        span(v-if='current < 7')
            h1(v-html='data[current].title')
        span(v-if='current === 1')
            p.info(v-html='data[current].text')
        span(v-if='current === 2')
            p.info(v-html='data[current].text')
        span(v-if='current === 3')
            p.info(v-html='data[current].text')
        span(v-if='current === 4')
            p.info(v-html='data[current].text')
        span(v-if='current === 5')
            span(v-if='complete[3] && complete[6]')
                p.info(v-html='data[current].complete')
            span(v-else)
                p.info(v-html='data[current].text')
    section
        .checked
            img(src='img/icon-complete.svg')
        span(v-if='current === 2')
            img(:src='`img/${data[current].image}`')
            MinisComputer
        //- span(v-else-if='current === 5')
        //-     img(v-if='complete[2] && complete[3]' :src='`img/${data[current].image2}`')
        //-     img(v-else :src='`img/${data[current].image}`')
        span(v-else)
            img(:src='`img/${data[current].image}`')
    footer
        span(v-if='current === 1')
            span
                p(v-html='data[current].alt')
        span(v-else-if='current === 3')
            p.info(v-html='data[current].alt')
        span(v-else-if='current === 4')
            //- p.info(v-html='data[current].alt')
        span(v-else-if='current === 5')
            span(v-if='complete[3] && complete[6]')
                button.next(@click='closeModal') Next
            p(v-else v-html='data[current].alt')
        span(v-else)
            p(v-html='data[current].alt')
    .overlay(@click='closeModal')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ data: 'taskData' }), ...mapState(['modalSize', 'modal', 'current', 'complete', 'dismissRound'])},
    methods: {
        closeModal(e) {
            if (e.srcElement.className === 'overlay' || e.srcElement.className === 'close' || e.srcElement.className === 'next' ) {
                if (this.dismissRound) {
                    this.$store.commit('handleFreeze', { val: true, time: 1500 })
                    setTimeout(() => {
                        this.modal && this.$store.commit('handleModal')
                        this.$store.dispatch('nextRoom')
                        this.$store.commit('handleDismissRound', false)
                    }, 1000)
                } else {
                    this.modal && this.$store.commit('handleModal')
                } 
            }
        },
    },
}
</script>

<style lang='sass' scoped>
.modal-module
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
        padding: 1.25rem 0.25rem .75rem 0.25rem
        z-index: 101
        h1
            font-family: XReg, sans-serif
            font-size: 2.25rem
            margin-bottom: 5px
        p
            line-height: 1.5
            font-size: 1.1rem
        .close
            content: url(~/static/img/icon-close.svg)
            position: absolute
            width: 38px
            top: 10px
            right: 9px
            cursor: pointer
        
    section
        height: 70%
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
            z-index: 11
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
    
    &.outro
        opacity: 0 !important
@media (max-height: 650px)
    .modal-module
        width: 80% !important
        height: 80% !important
        padding-bottom: 0
        min-height: auto

</style>
