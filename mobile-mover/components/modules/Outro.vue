<template lang='pug'>

.outro-module.flex.flex-col.max-w-7xl.relative
    .accents.absolute.left
        img(src="img/swirl-dots-heart.png")
    .accents.absolute.right
        img(src="img/hearts-dots.png")
    header.flex.flex-col.mb-6
        img.pt-4.mtm(src="img/mm-logo.svg")
    section
        //- .video
        //-     iframe(width='100%' height='100%' src='https://www.youtube-nocookie.com/embed/kBar9b_0B0g?rel=0&modestbranding=0&showinfo=0&controls=0' frameborder='0' allowfullscreen='')
        .copy.bg-white.rounded-2xl.shadow.py-6
            p.title.text-4xl.mt-12(v-if='win' v-html='data.win.title')
            p.title.text-4xl.mt-12(v-else) You Scored {{ entry.score }} out of 15
            p(v-if='win' v-html='data.win.copy')
            p(v-if='win' v-html='data.win.copy2')
            p(v-if='!win' v-html='data.lose.copy')
            p(v-if='!win' v-html='data.lose.copy2')
    footer
        button.primary(v-if='win' @click='handleView') {{data.win.button}}
        button.primary(v-else @click='handleView') {{data.lose.button}}
        button.primary(@click='openLeaderboard') view the leaderboard
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ data: 'outroData' }), ...mapState(['view', 'win', 'entry']) },
    methods: {
        handleView() {
            this.$store.commit('handleRestart')
        },
        openLeaderboard() {
            window.open(window.location.href + 'leaderboard', '_self')
        }
    },
}
</script>

<style lang='sass' scoped>
.outro-module
    @include flex-center-fill
    header, section, footer
        @include flex-center-fill
    flex-direction: column
    background: transparentize($mtm-white, 0.025)
    width: 100%
    height: 100%
    max-width: 95%
    max-height: 95%
    // border: 8px solid $mtm-primary
    // border-left: 16px solid $mtm-primary
    // border-right: 16px solid $mtm-primary
    border-radius: 80px
    padding-bottom: 1rem
    z-index: 99
    .accents
        display: none
        &.left
            top: 10%
            left: 8%
        &.right
            top: 50%
            right: 5%
        img
            max-width: 200px
    header
        width: 100%
        img.mtm
            max-width: 26%
            margin-top: 1rem
        p
            font-weight: 400
            text-transform: uppercase
            letter-spacing: -2px
            line-height: 1.15
            padding-top: 1rem
            color: $mtm-primary
    section
        z-index: 10
        .video
            width: 90%
            height: 100%
            margin-left: 5%
        .copy
            width: 90%
            max-width: 900px
            height: 100%
        p
            padding: 0.25rem 0.5rem
            max-width: 80%
            margin: 0 10% 0.5rem 10%
            font-weight: 400
            font-size: 1.85rem
            line-height: 1.15
            &.title
                text-transform: uppercase
                font-size: 2.25rem
                font-weight: bold
                margin: 10px 20%
                width: 60%
                text-transform: uppercase
                color: $mtm-primary
                padding-bottom: 0.5rem
                margin-bottom: 1rem
                font-weight: 600
                border-bottom: 3px solid $mtm-primary
    footer
        button
            align-self: flex-end
            margin: 1rem 0.5rem
            max-width: 325px

//

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .outro-module
        min-height: 110%
        header
            margin: 0.5% 0
            max-height: 125px
            img.mtm
                max-width: 38%
        section
            .video
                height: 76%
                margin: 1% 2.5% 0 5%
                align-self: flex-start
            .copy
                width: 92%
                height: auto
                margin: 0
                padding: 3.5rem 1.5rem 3.5rem 1.5rem
                p
                    max-width: 100%
                    margin: 0
                    line-height: 1.05
                    &.title
                        font-size: 2rem
                        margin: 1rem 0 0.5rem 0
        footer
            height: 100px
            button
                max-width: 80%
                height: 80px
                line-height: 1
                font-size: 2rem
                align-self: center
                margin-bottom: 2.5%
                z-index: 2
        .accents
            &.left
                top: 3%
                left: 3%

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .outro-module
        max-width: 95%
        header
            height: 55%
            margin-bottom: 2.5%
            img.mtm
                max-width: 90%
        section
            flex-flow: row wrap
            align-items: center
            justify-content: center
            .video
                width: 86%
                height: 60%
                margin: 0 auto
            .copy
                width: 100%
                height: auto
                margin: 1.5rem 1.5rem 0 1.5rem
                padding: 3.5rem 0.25rem 2.5rem 0.25rem
            p
                line-height: 1.1
                &.title
                    font-size: 2rem
                    margin-bottom: 0.5rem
        footer
            button
                max-width: 80%
                height: 100px
                line-height: 1
                font-size: 2rem
                align-self: flex-end
                margin-bottom: 5%

</style>
