<template lang='pug'>
.question-module(:class='[{ response }, { freeze }]')
    .question(v-if='view === "game" && !response')
        p(v-html='questionData && questionData.text')
    button.primary(@click='handleNext' v-if='view === "game" && response' v-html='buttonText')

</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: {
        ...mapGetters(['questionData']), ...mapState(['view', 'response', 'freeze', 'question']),
        buttonText() {
            return this.question === 3 || this.question === 6 || this.question === 9
                ? 'Next'
                : 'Next Question'
        }

    },
    methods: {
        handleNext() {
            this.$store.commit('setQuestion')
            this.handleAudio('play', 'button_click')
            this.question === 9 && (
                // gtm / end
                this.$store.commit('GA_RESULTSET'),
                this.$store.commit('GA_STARTENDDATAPUSH', 'end')
            )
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
.question-module
    @include flex-center
    align-items: flex-start
    width: 100%
    height: 100%
    padding-top: 1rem
    &.response
        align-items: center
    .question
        width: 100%
        max-width: 68%
        opacity: 0
        @media (max-width: 980px)
            max-width: 94%
        p
            font-size: 1.75rem
            line-height: 1.25
            text-align: center
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    // .question-module
    //     padding-bottom: 10%
</style>
