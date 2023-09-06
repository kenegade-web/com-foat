<template lang='pug'>
.modal-module(:class='[`current-${current}`, {outro}, {"step-2": complete[3]}, {"step-3": complete[7] }]' :style='modalSize')
    include ../assets/pug/index
    //- CURRENT  1-kiosk 2-tv 3-table 4-sign 5-desk 6-cell 7-laptop 8-note 9-tent
    //- COMPLETE 1-hospitality 2-analytics 3-cybersecurity 4-Data 5-communications 6-sdwan
    header
        .close(@click='closeModal')
        span(v-if='current === 1')
            h1(v-html='data[current].title')
            p(v-html='data[current].text')
        span(v-if='current === 2')
            h1(v-html='data[current].title')
            span(v-if='complete[7]')
                p(v-html='data[current].text')
        span(v-if='current === 3')
            h1(v-html='data[current].title')
            p(v-html='data[current].text')
        span(v-if='current === 4')
            h1(v-html='data[current].title')
            span(v-if='complete[3]')
                p(v-html='data[current].text')
        span(v-if='current === 5')
            h1(v-html='data[current].title')
            span(v-if='complete[3]')
                p(v-html='data[current].text')
        span(v-if='current === 9')
            h1(v-html='data[current].title')
            p(v-html='data[current].text')
        span(v-if='current === 10')
            h1(v-html='data[current].title')
            p(v-html='data[current].text')
        span(v-if='current === 13')
            h1(v-html='data[current].title')
            p(v-html='data[current].text')
    section
        .checked
            img(src='img/icon-complete.svg')
        span.mini(v-if='current === 1')
            img(:src='`img/${data[current].image}`')
            MinisKiosk
        span(v-if='current === 2')
            img(:src='`img/${data[current].image}`')
        span(v-if='current === 3')
            img(:src='`img/${data[current].image}`')
        span.w-full(v-if='current === 4')
            span.mini(v-if='complete[3]')
                MinisMap
            span(v-else)
                img(:src='`img/${data[current].image}`')
        span(v-if='current === 5')
            span(v-if='complete[3]')
                .cta
                    button.secondary(@click='handleOffice') Enter The Office
                img(:src='`img/${data[current].image}`')
            span(v-else)
                img(:src='`img/${data[current].image}`')
        span(v-if='current === 6')
            img(:src='`img/${data[current].image}`')
        span(v-if='current === 7')
            img(:src='`img/${data[current].image}`')
        span(v-if='current === 8')
            .video
        span(v-if='current === 9')
            img(:src='`img/${data[current].image}`')
        span(v-if='current === 10')
            .video
        span.w-full(v-if='current === 13')
            span.mini
                MinisLaptop
            img(:src='`img/${data[current].image}`')
        span(v-if='current === 11')
            span(v-if='note === 2')
                img(:src='`img/${data[current].image}`')
            span(v-if='note === 4')
                img(:src='`img/${data[current].image2}`')
            span(v-if='note === 6')
                img(:src='`img/${data[current].image3}`')
        span(v-if='current === 12')
            img(:src='`img/${data[current].image}`')
    footer
        span(v-if='current === 1')
            span(v-if='wonKiosk')
                p(v-html='data[current].alt')
            span(v-else)
                p.info(v-html='data[current].game.copy')
        span(v-if='current === 2')
            span(v-if='!complete[7]')
                p(v-html='data[current].alt')
        span(v-if='current === 4')
            span(v-if='complete[3] && !mapIntro')
                p
            span(v-else-if='complete[3] && mapIntro && !wonMap')
                p.info(v-html='data[current].game.copy')
            span(v-else-if='complete[3] && mapIntro && wonMap')
                p(v-html='data[current].response2')
            span(v-else)
                p(v-html='data[current].alt')
        span(v-if='current === 5')
            span(v-if='!complete[3]')
                p(v-html='data[current].alt')
        span(v-if='current === 6')
            p(v-html='data[current].text')
        span(v-if='current === 7')
            p(v-html='data[current].text')
        span(v-if='current === 10')
            p(v-show='videoWatched.includes(2)' @click='closeAfterVideo(2)') Skip Video
        span(v-if='current === 12')
            p(v-html='data[current].text')
    .overlay(@click='closeModal')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ data: 'taskData' }), ...mapState(['modalSize', 'modal', 'current', 'complete', 'outro', 'carl', 'officeRight', 'wonKiosk', 'wonOffice', 'metaGameOpen', 'mapIntro', 'wonMap', 'note', 'dismissRound', 'videoWatched']) },
    mounted() {
        this.getSize()
        if (this.modal && this.current === 8) {
            const options = {
                id: 859874139,
                responsive: true,
                autoplay: true,
                width: 'auto'
            }
            const bg = document.querySelector('.video')
            const player = new Vimeo.Player(bg, options)
            player.setVolume('0.4')
            player.getVideoId().then((id) => console.log(`player: ${id}`))
            player.getVolume().then((vol) => console.log(`volume: ${vol}`))

            player.on('ended', () => {
                this.closeAfterVideo()
                this.$store.commit('handleWatched', 1)
            })

        }
        if (this.modal && this.current === 10) {
            const options = {
                id: 859874172,
                responsive: true,
                autoplay: true,
                width: 'auto'
            }
            const bg = document.querySelector('.video')
            const player = new Vimeo.Player(bg, options)
            player.setVolume('0.4')
            player.getVideoId().then((id) => console.log(`player: ${id}`))
            player.getVolume().then((vol) => console.log(`volume: ${vol}`))
            player.on('timeupdate', (time) => {
                time.seconds >= 32 && !this.videoWatched.includes(2) && this.$store.commit('handleWatched', 2)
            })
            player.on('ended', () => {
                this.closeAfterVideo()
                this.$store.commit('handleWatched', 2)
            })

        }
    },
    methods: {
        closeAfterVideo(val) {
            this.$store.commit('handleAnimate', 'wall')
            console.log('animate')
            this.dismissRound ? (this.$store.dispatch('endRound'),
                setTimeout(() => {
                    this.$store.commit('handleDismissRound', false)
                    this.$store.dispatch('postScore')
                }, 1000)) : (
                // this.$store.commit('handleAnimate', 'check'),
                val === 2 ? this.modal && this.$store.commit('handleModal') :
                    setTimeout(() => {
                        this.modal && this.$store.commit('handleModal')
                    }, 2000)

            )
        },
        closeModal(e) {
            console.log(e)
            if (e.srcElement.className === 'overlay' || e.srcElement.className === 'close') {
                this.dismissRound ? (this.$store.dispatch('endRound'),
                    setTimeout(() => {
                        this.$store.commit('handleDismissRound', false)
                        this.$store.dispatch('postScore')
                    }, 1000)) : this.modal && this.$store.commit('handleModal')
            }
        },
        handleOffice() {
            this.$store.commit('handleModal')
            this.$store.commit('setOffice', true)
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
    border: 8px solid $cb-white
    box-shadow: 0 0 12px transparentize($cb-primary, 0.5 )
    padding: 0 2.5%
    background: transparentize($cb-primary, 0.03 )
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
        .cta
            @include flex-center-absolute
            align-items: flex-end
            margin-top: 75px
            button
                margin-bottom: 15px
        .result
            @include flex-center
            width: 100%
            height: 350px
            font-size: 1.5rem
            font-weight: 500
            color: $cb-primary
            background: white
        .video
            position: absolute
            top: 0
            left: 4%
            width: 92%
            border-radius: 2rem
            overflow: hidden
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
            &.tally
                height: 20px
                margin-top: -20px
                font-family: XBold, sans-serif
                font-size: 1.6rem
                font-weight: 600
                &.complete
                    color: $cb-secondary
            &.info
                margin-right: -33px
                margin-top: 20px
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
    &.current-6, &.current-7
        section
            height: auto
            img
                margin-top: 0px
    &.current-2, &.current-3, &.current-4, &.current-5
        section
            height: 65%
            img
                margin-top: 0px
    &.current-8
        section
            height: 70%
            margin-bottom: -3%
    &.current-9
        section
            height: 55%
            img
                margin-top: 0px
    &.current-10
        header 
            h1
                margin-bottom: 0.5rem
        section
            height: 72%
            margin-top: 0.5rem
            margin-bottom: -4%
            .video
                left: 7%
                width: 86%
        footer
            span
                display: flex
                width: 86%
                justify-content: flex-end
                align-items: center
                min-height: 22px
            p
                cursor: pointer
                font-size: 0.9rem
                font-weight: 400
                text-decoration: underline
                text-underline-offset: 0.15rem
    &.current-11, &.current-12
        header
            margin-top: 10px
        section
            height: auto
            img
                margin-top: 0px
    &.current-5
        footer
            p.tally
                margin-top: -10px
            p.meta
                height: 30px
                margin: 5px 0
                transition: opacity, height 0.35s ease
                opacity: 0
                &.show
                    opacity: 1
    &.outro
        opacity: 0 !important
@media (max-height: 650px)
    .modal-module
        width: 60% !important
        height: 84% !important
        padding-bottom: 1rem
</style>
