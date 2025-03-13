<template lang='pug'>
.outro-module
    #outro.howto
        header
            img.logo(src='img/cb9-logo.svg')
        section.flex(v-if='!end_rating')
            .confirm(v-if="result !== 'win'")
                h1(v-html='data[result].title')
                .score(v-html='score')
                p(v-html='data[result].copy')
                p.hint(v-html='data[result].copy2')
                StarRating( @rating-selected='setRating'
                    :increment='1'
                    :max-rating='5'
                    inactive-color='#616161'
                    active-color='#EEC140'
                    :star-size='44'
                    :show-rating='false'
                    v-model='rating'
                    )
            .confirm(v-else)
                h1(v-html='data[result].title')
                .score(v-html='score')
                p(v-html='data.confirmation.bonusCopy')
                button.primary(@click='goToBonus' v-html='data[result].button')
        section.flex.last(v-else)
            .confirm(v-if="this.gamePart !== 'done'")
                h1(v-html='data.confirmation.title')
                p.hint(v-html='data.confirmation.copy')
                button.primary(@click='openLeaderboard' v-html='data[result].button')
            .confirm(v-else)
                //- p(v-html='data.bonusFinish.title')
                h1(v-html='scoreCopy')
                p.hint(v-html='data.bonusFinish.copy')
                button.mt-4.primary(@click='openLeaderboard' v-html='data.bonusFinish.button')
        footer

</template>

<script>
import gsap from 'gsap'
import { mapState, mapGetters } from 'vuex'
import StarRating from 'vue-star-rating'
export default {
    components: {
        StarRating
    },
    mounted() {
        this.$store.commit('setFreeze', false)
        if (this.gamePart == 'done') {
            gsap.set('#outro', { scale: "0", rotation: "-45" })
            const tl = gsap.timeline()
            tl.to('#outro', { duration: 1, scale: 0, delay: .5, scale: 1, rotation: "-0", ease: 'back.out' })
        }
    },
    computed: {
        ...mapGetters({ data: 'outroData' }), ...mapState(['view', 'howto', 'showForm', 'score', 'end_rating', 'gamePart', 'golfFinalResult']),
        result() {
            if (this.score >= -12) {
                return 'lose'
            } 
            else if (this.score >= -24) {
                return 'pass'
            }
            else {
                return 'win'
            }
        },
        scoreCopy() {
            return `Your closest shot was ${this.golfFinalResult } from the hole. Put that with your top-tier score on the CB Back Nine and that's a pretty good day.`
        },
    },
    methods: {
        openLeaderboard() {
            window.open(window.location.href + 'leaderboard', '_self')
        },
        goToBonus() {
            // console.log('bonus')
            this.$store.commit('handleView')
            //window.open(window.location.href + 'leaderboard', '_self')
        },
        setRating(val) {
            this.$store.commit('setRating', { version: 'after', rating: val })
        }
    },
}
</script>

<style lang='sass' scoped>
.outro-module
    @include flex-center-fill
    max-width: 1000px
    header, section, footer
        @include flex-center-fill
    .outro, .howto
        display: flex
        flex-direction: column
        width: 100%
        height: 100%
        min-height: 440px
        max-height: 540px
        z-index: 99
        p, h1
            font-size: 1.2rem
            padding: 1rem 0.5rem
            line-height: 1.15
            font-weight: 300
        h1
            font-size: 2rem
            width: 85%
            margin: 0 auto
            font-weight: 600
        strong
            font-size: 1.5rem !important
        header
            height: 22.5%
            min-height: 88px
            align-items: flex-end
            padding-bottom: 2.5%
            max-width: 100%
            margin: 0 auto
            .logo
                max-width: 70%
        section
            height: 30%
            padding: 0.5rem
            max-width: 70%
            margin: 0 15%
        footer
            height: 40%
            flex-flow: column
            button
                margin-top: 1.5rem
            p
                width: 70%
                font-size: 1.15rem
                margin-top: 0.5rem
    .outro
        background: $cb-white
    .howto
        background: $cb-gray
        .form-wrap
            align-items: center
            max-width: 90%
            margin: 0 auto
            .info
                flex: 3
                height: 90%
                display: flex
                flex-flow: column
                color: $cb-white
                padding: 1rem
                font-size: 1.5rem
                line-height: 1
                text-align: left
                p
                    color: $cb-secondary
                    padding-bottom: 0
                    padding-left: 0
            .form
                flex: 4
                height: 90%
                padding-left: 2.5%
        .confirm
            color: $cb-white
            padding: 0.5rem
            p
                font-size: 1.55rem
                padding: 0.5rem
                line-height: 1.5
            h1
                font-size: 1.65rem
                line-height: 1.5
                text-transform: uppercase
            .score
                color: $cb-secondary
                text-shadow: 0 0 4px #000
                font-size: 3rem
                line-height: 1
                padding-right: 1rem
            .hint
                font-size: 1.35rem
                color: $cb-secondary
                padding: 0
                margin-bottom: 1rem
            button
                max-width: 500px
                margin-top: 1.5rem
            .vue-star-rating
                justify-content: center
        header
            background: $cb-white
        section
            height: 72%
            max-width: 88%
            margin: 0 auto
            flex-flow: column
            justify-content: space-around
            &.last
                .confirm
                    @include flex-center-fill
                    flex-flow: column
                    justify-content: space-around
        footer
            height: 5%
            button
                align-self: flex-end

@media only screen and (min-device-width: 320px) and (max-device-width: 767px) and (orientation: portrait)
    .outro-module
        width: 92%
        height: 92%
        .intro, .howto
            max-height: 100%
            min-height: 100%
            header
                height: 10%
                padding-bottom: 2.5%
                max-width: 100%
                .logo
                    max-width: 88%
            section
                max-width: 88%
                margin: 0 auto
            footer
                button
                    height: 90px
                    font-size: 1.65rem
                    margin-bottom: 5%
        .intro
            p
                font-size: 1.85rem
            section
                height: 52.5%
            footer
                height: 30%
                p
                    font-size: 1.5rem
                    width: 90%
                button
                    max-width: 80%
                    margin-bottom: 5%
        .howto
            p
                font-size: 1.65rem
                line-height: 1.25
            span
                font-size: 1.85rem
                padding-bottom: 1rem
            section
                height: 85%
                flex-flow: column
                &.form-wrap
                    margin-top: 1.5rem
            footer
                height: 2.5%
            .confirm
                padding: 0.15rem
                h1
                    font-size: 2.35rem
                p
                    font-size: 2rem
                .hint
                    font-size: 1.85rem
                button
                    max-width: 90%
            button
                max-width: 90%
                height: 90px
                font-size: 1.65rem

</style>
