<template lang="pug">
.howto-module
    include ../../assets/pug/index
    .instructions
        section
            .modal#howto
                header
                    h1.mt-4(v-html='howToData.title')
                section
                    .howtos.w-full
                        .instruction(v-for="(howto, index) in howToData.instructions" :key="index")
                            img(:src="`howto/${howto.icon}`")
                            span
                                p.mb-2 {{ howto.title }}
                                p {{ howto.desc }}
                    button(@click='handleView') Got It
            .modal-bg(:style="this.modalSize")
</template>

<script>
import gsap from 'gsap'
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ howToData: 'howToData' }),
        ...mapState(['view', 'howto']),
        
    },
    mounted() {
        gsap.set('.modal#howto', { x: "-110%" })
        gsap.set('.modal-bg', { opacity: 0 })
        const tl = gsap.timeline()
        tl.to('.modal#howto', { duration: 1, x: 0, delay: .5, ease: 'power.inOut' })
        tl.set('.modal-bg', { opacity: 1 })
        tl.to('.modal-bg', { duration: 2.5, x: 75,  ease: 'power.inOut'})
       setTimeout(() => {
             this.setModalBG()
       }, 1000);
        window.addEventListener('resize', () => {
                this.setModalBG()
        })
    },
    data() {
        return {
            modalSize: {
                height: 'auto',
            }
        }
    },
    methods: {
        handleView() {
            this.$store.commit('handleView')
            this.$store.commit('handleFreeze', { val: true, time: 1500 })
        },
        setModalBG() {
            let box = document.querySelector('.modal')
            let init = box.getBoundingClientRect()
            this.modalSize.height = init.height + 'px' 
            console.log(this.modalSize.height)
        },
    },
}
</script>

<style lang="sass" scoped>
.howto-module
    display: flex
    justify-content: center
    width: 100%
    height: 100%
    z-index: 1
    // @include max
    .instructions
        position: relative
        display: flex
        flex-direction: column
        justify-content: center
        width: 100%
        height: 100vh
        section, footer
            @include flex-center
        section
            flex-direction: column
            position: relative
            @include flex-start
            h1
                @include x-font
                font-size: 2.85rem
                font-weight: 500
                line-height: 1.15
                opacity: 1 //

            .modal
                grid-template-rows: .25fr auto
                header
                    h1
                        @include x-font
                        font-size: 2.85rem
                        font-weight: 500
                        line-height: 1.15
                        text-align: center
                        // margin-bottom: 20px
                section
                    width: 100%
                    @include flex-center
                    @include max
                    @include x-font
                    font-size: 1.4rem
                    font-weight: 300
                    margin: auto
                    .copy
                        padding-left: 2%
                    .howtos
                        display: flex
                        justify-content: center
                        max-width: 1000px
                        .instruction
                            display: flex
                            flex-direction: column
                            justify-content: flex-start
                            width: 20vw
                            max-width: 300px
                            height: auto
                            margin: 1rem auto
                            // background: $cb-primary
                            // border: 3px solid #1a4ebc
                            border-radius: 10px
                            padding: 0.7rem
                            @include x-font
                            color: $cb-black
                            font-size: 1.25rem
                            text-transform: none
                            transition: all 0.5s
                            // &:hover
                            //     background: linear-gradient(45deg, $cb-light 25%, #78bff8 50%, $cb-light 75%)
                            img
                                width: 250px
                                height: auto
                                // margin-top:-70px
                            p:first-child
                                text-transform: uppercase
                                font-weight: 600
                                border-bottom: 1px solid white
                            p:last-child
                                font-size: 1.2rem
                                font-weight: 300
                                padding: 0 1rem
                                line-height: 1.5
                                
                    .cad-e
                        display: flex
                        justify-content: center
                        align-items: center
                        img
                            @include slowrotate
                            width: 50px
                            height: auto
                            margin-right: 1rem
                        span
                            @include x-font
                            font-size: 1.4rem
                            font-weight: 300
                            color: $cb-dark            
            .modal-bg
                min-height: 550px
                height: auto
                transition-delay: 0s
                transition-duration: 0s


@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .howto-module
        .instructions
            section
                .modal
                    grid-template-rows: .5fr auto
                    width: 90vw
                    margin: auto
                    border-radius: 20px
                    margin: -10vh auto
                    section
                        .howtos
                            display: flex
                            justify-content: center
                            flex-direction: column
                            .instruction
                                flex-wrap: nowrap
                                flex-direction: row
                                align-items: center
                                width: 90vw
                                max-width: 500px
                                padding-top: 10px
                                box-shadow: 0 0 10px #f4f4f4
                                img
                                    margin-bottom: 0
                                    max-width: 155px
                                span
                                    p
                                        text-align: left
                                        font-size: 1.75rem
                                    p:first-child
                                        margin-left: 1.5rem
                                        font-weight: 500
                                    p:last-child
                                        font-size: 1.25rem
                                        font-weight: 300
                                        line-height: 1.5
                                        padding-left: 1.5rem
                                        padding-right: 4rem
                        button
                            margin: 2rem

                .modal-bg
                    display: none
</style>
