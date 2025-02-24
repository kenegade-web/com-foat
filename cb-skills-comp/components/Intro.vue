<template lang="pug">
.intro-module
    include ../assets/pug/index
    .welcome(:class='{alt: intro}')
        header
        section
            .modal(v-if='intro')
                header
                    img.mt-3.cb-logo(src="cb_logo.svg")
                    //- img.mt-3(src="QfG-Logo.svg")
                section
                    h1.w-full(v-html='data.subhead')
                    span.mt-3(v-html='data.copy')
                footer
                    //- button.leaderboard.secondary(@click='showLeader' v-if="!firstLoad") {{data.leaderboard}}
                    button.start(@click='handleView' ) BEGIN
            .modal-bg.slide-in
        footer
            //- img.cb-kn-logo(src="cb-kn-logo.png" @click="handlePreview")
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters({ data: 'introData' }),
        ...mapState(['view', 'intro', 'firstLoad']),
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
        handleDevBasketball() {
            this.$store.commit('handleDevBasketball')
            setTimeout(() => {
                this.$store.commit('setAnimate', 'fadeQuestion')
            }, 1000)
        },

        handlePreview(event) {
            if (event.shiftKey) {
                this.$store.commit('handleDevBasketball')
                setTimeout(() => {
                    this.$store.commit('setAnimate', 'fadeQuestion')
                }, 1000)
            }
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
        grid-template-rows: 0.5fr auto 0.5fr
        width: 100%
        height: 100vh
        header, section, footer
            @include flex-center
        header
            position: relative
            min-height: 110px
            .cb-logo
                width: 30%
                min-width: 300px
                max-width: 350px
                position: absolute
        section
            position: relative
            align-items: flex-start
            flex-flow: column
            h1
                @include x-font
                font-size: 1.8rem
                // font-weight: 500
                color: $cb-primary
                line-height: 1.15
                margin:  1rem 0
                opacity: 1 //
            
        footer
            .cb-kn-logo
                width: 250px
                align-self: flex-end
                margin-bottom: 1rem
                // pointer-events: none

</style>
