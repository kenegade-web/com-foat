<template lang="pug">
.intro-module
    include ../assets/pug/index
    .welcome(:class='{alt: intro}')
        header
        section
            .modal(v-if='intro')
                header
                    h1.w-full(v-html='data.title')
                    h3.w-full(v-html='data.subhead')
                section
                    span.my-5.mx-auto(v-html='data.copy')
                footer
                    button.start(@click='handleView' v-html='data.button') 
                    button.mt-4.leaderboard(v-if="mobile" @click='showLeader' v-html='data.button2') 
                    img.mt-8.cb-logo(src="players_cb_lockup.png")
            .modal-bg.slide-in(:style="this.modalSize")
        footer
            p
                small(v-html='data.disclaim')
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'introData' }),
        ...mapState(['view', 'intro', 'firstLoad', 'mobile']),
    },
    mounted() {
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
        showLeader() {
            this.$store.commit('handleFreeze', { val: true, time: 1500 })
            this.$store.dispatch('goToLeaderboard')
        },

        setModalBG() {
            let box = document.querySelector('.modal')
            let init = box.getBoundingClientRect()
            this.modalSize.height = init.height + 'px' 
        },
    },
}
</script>

<style lang="sass" scoped>
.intro-module
    display: flex
    justify-content: center
    width: 100%
    z-index: 1
    // @include max
    .welcome
        position: relative
        display: grid
        grid-template-rows: 0.5fr
        width: 100%
        height: 100vh
        header, section, footer
            @include flex-center
        header
            position: relative
            flex-direction: column
            // min-height: 110px
        section
            position: relative
            align-items: flex-start
            flex-flow: column
            .modal
                grid-template-rows: 0.5fr auto
            h1
                @include x-font
                font-size: 2.5rem
                font-weight: 500
                color: $cb-primary
                line-height: 1.15
                margin:  1rem 0 0
                opacity: 1 //
            h3
                font-size: 1.75rem
            span
                color: $cb-black
                font-size: 1.38rem
                line-height: 1.5
                width: 95%
                
            footer
                flex-direction: column
                justify-content: flex-start
                .cb-logo
                    width: 50%
                    min-width: 300px
                    max-width: 350px
                    // position: absolute
                .leaderboard
                    background: $cb-secondary
                    border-color: $cb-secondary
                    color: $cb-dark
                    scale: .8
                    &:hover
                        background: $cb-dark
                        border-color: $cb-dark
                        color: $cb-white
                small
                    width: 70%
                    font-weight: 300
                    color: $cb-black
                    // margin-top: 1rem
            
        footer
            p
                color: $cb-white
                font-weight: 500
                line-height: 1.25
                // pointer-events: none
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .intro-module
        .welcome
            section
                .modal
                    width: 95vw
                    border-radius: 20px
                    margin: -15vh auto
                    header
                        min-height: 175px
                        .cb-logo
                            width: 100%
                            min-width: 300px
                            max-width: 450px
                            margin: 2rem auto
                    footer
                        margin: 2rem auto
                        small
                            width: 80%
                            
                .modal-bg
                    display: none
</style>
