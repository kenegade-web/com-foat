<template lang="pug">
.howto-module
    .instructions#howto
        section
            .modal.bonus
                header
                    h1.mt-4(v-html='howToData.title')
                section
                    .howtos.w-full
                        .instruction(v-for="(howto, index) in howToData.instructions" :key="index")
                            img(:src="`bonus/howto/${howto.icon}`")
                            span
                                p.mb-2 {{ howto.title }}
                                p {{ howto.desc }}
                    button.primary(@click='handleView') Got It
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
        gsap.set('.instructions#howto', { x: "-110%" })
        const tl = gsap.timeline()
        tl.to('.instructions#howto', { duration: 1, x: 0, delay: .5, ease: 'power.inOut' })
    },
    methods: {
        handleView() {
            this.$store.commit('handleView')
            this.$store.commit('handleFreeze', { val: true, time: 1500 })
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
        section, footer
            @include flex-center
        section
            flex-direction: column
            position: relative
            // @include flex-start
            // background: transparentize($cb-white, .25)
            padding: 0rem 1rem 1rem
            h1
                @include x-font
                font-size: 2.85rem
                font-weight: 500
                line-height: 1.15
                color: $cb-white
            .modal.bonus
                backdrop-filter: blur(10px)
                background: transparentize($cb-tertiary, .25)
                border-radius: 20px
                grid-template-rows: .15fr auto
                width: 90%
                header
                    h1
                        @include x-font
                        font-size: 2.85rem
                        font-weight: 500
                        line-height: 1.15
                        text-align: center
                section
                    background: none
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
                            align-items: center
                            width: 20vw
                            max-width: 300px
                            height: auto
                            margin: 0 auto 1rem
                            // background: $cb-primary
                            // border: 3px solid #1a4ebc
                            border-radius: 10px
                            padding: 0.7rem
                            @include x-font
                            color: $cb-white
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
                                


@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .howto-module
        .instructions
            section
                .modal.bonus
                    grid-template-rows: .5fr auto
                    width: 90vw
                    margin: auto
                    border-radius: 20px
                    margin: 10vh auto
                    section
                        .howtos
                            display: flex
                            justify-content: center
                            flex-direction: column
                            .instruction
                                flex-wrap: nowrap
                                flex-direction: row
                                align-items: center
                                width: 100%
                                max-width: 800px
                                padding-top: 10px
                                // box-shadow: 0 0 10px #f4f4f4
                                margin: 20px 0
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
                            width: 50%
                            max-width: 300px

                .modal-bg
                    display: none
</style>
