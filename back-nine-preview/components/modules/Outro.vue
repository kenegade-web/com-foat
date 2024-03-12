<template lang='pug'>
.outro-module
    //- #outro.outro(v-if='!howto')
    //-     header
    //-         img.logo(src='img/cb9-logo.svg')
    //-     section.flex-col
    //-         p(v-html='data.copy')
    //-     footer
    //-         button.primary(@click='handleView' v-html='data.button')
    //-         p(v-html='data.copy2')
    #outro.howto
        header
            img.logo(src='img/cb9-logo.svg')
        section.flex(v-if='!end_rating')
            .confirm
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
        section.flex.last(v-else)
            .confirm
                h1(v-html='data.confirmation.title')
                p.hint(v-html='data.confirmation.copy')
                button.primary(@click='openLeaderboard' v-html='data[result].button')
        footer

</template>

<script>
import { mapState, mapGetters } from 'vuex'
import StarRating from 'vue-star-rating'
export default {
    components: {
        StarRating
    },
    mounted() {
        this.$store.commit('setFreeze', false)
    },
    computed: {
        ...mapGetters({ data: 'outroData' }), ...mapState(['view', 'howto', 'showForm', 'score', 'end_rating']),
        result() {
            if (this.score >= -12) {
                return 'lose'
            } else
                if (this.score >= -26) {
                    return 'pass'
                }
                else {
                    return 'win'
                }
        }
    },
    methods: {
        openLeaderboard() {
            window.open(window.location.href + 'leaderboard', '_self')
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
            font-size: 1.4rem
            padding: 1rem 0.5rem
            line-height: 1.15
            font-weight: 300
        h1
            font-size: 1.6rem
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
        background: $cb9-white
    .howto
        background: $cb9-gray
        .form-wrap
            align-items: center
            max-width: 90%
            margin: 0 auto
            .info
                flex: 3
                height: 90%
                display: flex
                flex-flow: column
                color: $cb9-white
                padding: 1rem
                font-size: 1.5rem
                line-height: 1
                text-align: left
                p
                    color: $cb9-secondary
                    padding-bottom: 0
                    padding-left: 0
            .form
                flex: 4
                height: 90%
                padding-left: 2.5%
        .confirm
            color: $cb9-white
            padding: 0.5rem
            p
                font-size: 1.55rem
                padding: 0.5rem
            h1
                font-size: 1.65rem
                text-transform: uppercase
            .score
                color: $cb9-secondary
                text-shadow: 0 0 4px #000
                font-size: 3rem
                line-height: 1
                padding-right: 1rem
            .hint
                font-size: 1.35rem
                color: $cb9-secondary
                padding: 0
            button
                max-width: 340px
        header
            background: $cb9-white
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
//

// @media only screen and (max-height: 650px) and (min-width: 1000px)
//     .intro-module
//         .intro
//             header
//             section
//             footer
//         .howto
//             header
//             section
//             footer

// @media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
//     .intro-module
//         .intro
//             header
//             section
//             footer
//         .howto
//             header
//             section
//             footer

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
