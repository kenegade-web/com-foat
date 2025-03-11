<template lang="pug">
.outro-module
    include ../assets/pug/index
    .outro
        header
        section
            .modal#outro(v-if='!win')
                header
                    img.cb-logo(src="players_cb_lockup.png")
                section
                    h1.w-full(v-html='data.failTitle')
                    span.mt-3(v-html="data.failCopy")
                    //- span.mt-3(v-html='data.copy')
                footer
                    button.restart(@click="handleRestart()" v-html='data.button2') 
                    //- button.start(@click="handleView('form')" v-html='data.button1') 
            .modal#outro(v-else)
                header
                    img.cb-logo(src="players_cb_lockup.png")
                section
                    h1.w-full(v-html='data.title')
                    span.mt-3(v-html="scoreCopy")
                    span.mt-3 Check out the leaderboard to see how you fared against the pack. You delivered an outstanding performance, just like Comcast Business.
                footer
                    button.restart(@click="handleRestart()" v-html='data.button2') 
                    button.start(@click="handleView('form')" v-html='data.button1')
            .modal-bg.slide-in(:style="this.modalSize")
        footer
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import gsap from 'gsap'
export default {
    mounted() {
        gsap.set('.modal#outro', { x: "-110%" })
        gsap.set('.modal-bg', { opacity: 0 })
        const tl = gsap.timeline()
            tl.to('.modal#outro', { duration: 1, x: 0, delay: 2.5, ease: 'power.inOut' })
            tl.set('.modal-bg', { opacity: 1 })
            tl.to('.modal-bg', { duration: 2.5, x: 75,  ease: 'power.inOut'})

        setTimeout(() => {
             this.setModalBG()
        }, 1000);

        window.addEventListener('resize', () => {
                this.setModalBG()
        })
    },
    
    computed: {
        ...mapGetters({ data: 'resultData', entry: 'entryData'}),
        ...mapState(['view', 'score', 'win', 'entry']),
        scoreCopy() {
            return `After three shots, your best distance was <strong>${this.entry.distance }</strong>.`
        },
    },
    data() {
        return {
            modalSize: {
                height: 'auto',
            }
        }
    },
    methods: {
        handleView(val) {
            this.$store.commit('handleView', val)
        },
        handleRestart(val) {
            this.$store.commit('handleRestart')
        },
    },
    setModalBG() {
        let box = document.querySelector('.modal')
        let init = box.getBoundingClientRect()
        this.modalSize.height = init.height + 'px' 
        console.log(this.modalSize.height)
    },
}
</script>

<style lang="sass" scoped>
.outro-module
    display: flex
    flex-direction: column
    justify-content: center
    width: 100%
    height: 100%
    z-index: 1
    // @include max
    .outro
        position: relative
        display: grid
        grid-template-rows: 0.25fr auto 0.25fr
        width: 100%
        height: 100vh
        header, section, footer
            @include flex-center
        header
            position: relative
            min-height: 110px
            .cb-logo
                width: 35%
                min-width: 300px
                max-width: 450px
                position: absolute
        section
            position: relative
            align-items: flex-start
            flex-flow: column
            .modal
                grid-template-rows: 0.25fr auto
            h1
                @include x-font
                font-size: 2.85rem
                font-weight: 500
                color: $cb-primary
                line-height: 1.15
                margin:  1rem 0
            span
                align-self: center
                color: $cb-black
                
                line-height: 1.5
                &:nth-child(2)
                    font-size: 2rem
                    font-weight: 300
                    
            footer
                flex-direction: row
                justify-content: center
                button
                    margin: 0 1rem
                    font-weight: 400
                    &.restart
                        background: $cb-secondary
                        color: $cb-dark
                        &:hover
                            background: $cb-dark
                            color: $cb-white
            .modal-bg
                min-height: 550px
                height: auto



@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .outro-module
        grid-template-rows: .5fr 2fr .5fr
        .outro
            section
                .modal
                    grid-template-rows: 0.5fr auto 1fr
                    height: 90%
                    width: 95%
                    margin: auto
                    border-radius: 20px
                    header
                        img
                            width: 100%
                            max-width: 80vw
                        h1
                            font-size: 2.2rem
                            max-width: 100%

                    footer
                        display: flex
                        flex-direction: column-reverse
                        padding-bottom: 1rem
                        button
                            margin: 1rem
                            font-size: 2rem
                            height: 90px
                            max-width: 400px
            .modal-bg
                display: none


</style>
