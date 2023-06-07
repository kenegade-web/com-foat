<template lang='pug'>
.modal-module(:class='{ freeze }' :style='modalSize')
    include ../../assets/pug/index
    header
        .close(@click='closeModal')
        h1 
    section
        span(v-if='current === 2 || current === 5 || current === 6')
            img(v-if='complete[1]' :src='`img/${data[current].image}`')
            img(v-else :src='`img/${data[current].altImage}`')
        span(v-else-if='current === 3')
            span(v-if='complete[0]' )
                p(v-html='data[current].text')
                br
                p(v-html='data[current].game.copy')
            span(v-else)
                img(:src='`img/${data[current].image}`')
        span.w-full(v-else-if='current === 4')
            span(v-if='complete[1]')
                +phone
            img(v-else :src='`img/${data[current].image}`')
        span(v-else)
            img(:src='`img/${data[current].image}`')
    footer
        span(v-if='current === 5 || current === 6')
            span(v-if='complete[1]')
                p(v-html='data[current].text')
            span(v-else)
                p(v-html='data[current].alt')
        span(v-else-if='current === 1')
            span(v-if='complete[1]' )
                p(v-html='data[current].alt')
            span(v-else )
                p(v-html='data[current].alt')
        span(v-else-if='current === 2')
            span(v-if='complete[1]' )
                //- button.primary.disabled start now
                button.primary(@click='handleClick') cheat!
        span(v-else-if='current === 3')
            span(v-if='complete[0]' )
                //- button.primary.disabled start now
                button.primary(@click='handleClick') cheat!
            span(v-else)
                p(v-html='data[current].alt')
        span(v-else-if='current === 4')
            span(v-if='complete[1]')
                p(v-html='data[current].text')
            span(v-else)
                p(v-html='data[current].alt')
        span(v-else-if='current === 9')
            span(v-if='carl === 1')
                p(v-html='data[current].text')
            span(v-if='carl === 2')
                p(v-html='data[current].text2')
            span(v-if='carl === 3')
                p(v-html='data[current].text3')
        span(v-else)
            span
                p(v-html='data[current].text')
    .overlay(@click='closeModal')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ data: 'questionData' }), ...mapState(['modalSize', 'modal', 'current', 'complete', 'carl', 'freeze']) },
    methods: {
        closeModal(e) {
            console.log(e)
            if (e.srcElement.className === 'overlay' || e.srcElement.className === 'close') {
                this.modal && this.$store.commit('handleModal')
            }
        },
        handleClick() {
            this.$store.commit('handleComplete', 'correct')
            this.$store.commit('handleModal')
        }
    },
}
</script>

<style lang='sass' scoped>
.modal-module
    @include flex-center-absolute
    flex-flow: column wrap
    border-radius: 3rem
    background: transparentize($cb-primary, 0.03 )
    z-index: 100
    opacity: 0 // gsap
    header, section, footer
        @include flex-center
        font-family: montserrat, sans-serif
        font-size: 1.35rem
        line-height: 1.15
        width: 100%
        padding: 0 10%
        color: $cb-white
        z-index: 100
    header
        z-index: 101
        h1
            font-family: XReg, sans-serif
            font-size: 3.25rem
            color: $cb-secondary
        .close
            content: url(~/static/img/icon-close.svg)
            position: absolute
            width: 50px
            top: 20px 
            right: 20px
            cursor: pointer
    section
        padding: 1rem 10%
    footer
        flex-flow: column
        button
            min-width: 250px
            margin: 1rem
        .buttons
            width: 100%
            button
                min-width: 48%
    .overlay
        position: fixed
        width: 100%
        height: 100%
        z-index: 99
        cursor: pointer
</style>
