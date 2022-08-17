<template lang='pug'>
.modal-module
    header(:class='view')
        h1(v-if='view === "outro"' v-html='`${modalData.title} <span>${correct.length} out of 9</span>`')
        h1(v-if='view === "result"' v-html='modalData.title')
    section
        p(v-if='view === "result" && current' v-html='modalData.copy2')
        p(v-else v-html='modalData.copy')
    footer(:class='view')
        button.primary(@click='handleView' v-html='modalData.button')

</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    data() {
        return {
            first: true
        }
    },
    computed: {
        ...mapGetters(['introData', 'howtoData', 'resultData']), ...mapState(['view', 'result', 'correct', 'current']),
        modalData() {
            return (
                this.view === 'intro'
                    ? this.introData
                    : this.view === 'howto'
                        ? this.howtoData
                        : this.view === 'result'
                            ? this.resultData[this.result]
                            : this.view === 'outro'
                                ? this.resultData[this.result]
                                : null
            )
        }
    },
    methods: {

        handleView() {
            this.first ? (setTimeout(() => { this.handleAudio('play', 'music'), 1000 }), this.first = false) : null
            this.handleAudio('play', 'button_click')
            this.$store.commit('setView')
            this.view === 'intro'
                && this.$store.commit('GA_STARTENDDATAPUSH', 'start')
            this.view === 'outro'
                && this.$store.commit('GA_STARTENDDATAPUSH', 'end')
        },
        handleAudio(mode, id) {
            this.$store.dispatch('audio/handleAudio', {
                mode: mode,
                audioId: id,
            })
        },

    }

}
</script>

<style lang='sass' scoped>
.modal-module
    display: grid
    grid-template-rows: 0.25fr 2fr 1fr
    background: rgb(255 255 255 / 65%)
    border: 4px solid $mm-primary
    border-radius: 22px
    max-width: 68%
    @media (max-width: 980px)
        max-width: 94%
    header, section, footer
        @include flex-center
    header
        min-height: 50px
        &.result
            min-height: auto
        &.outro
            min-height: auto
        h1
            letter-spacing: -0.05rem
            font-size: 2.2rem
            color: $mm-primary
            text-align: left
            text-transform: uppercase
            margin-top: 1.5rem
    section
        p
            font-size: 1.55rem
            line-height: 1.3
            text-align: left
            max-width: 86%
    footer
        min-height: 125px
        &.result
            button
                max-width: 350px
                
@media only screen and (max-height: 650px) and (min-width: 1200px)
    .modal-module
        height: 85%
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .modal-module
        min-height: 110%  
        height: initial
        footer, header
            min-height: auto
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .modal-module
        min-height: 80%
</style>
