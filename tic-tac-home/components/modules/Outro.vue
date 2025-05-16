<template lang='pug'>

.outro-module.flex.flex-col.max-w-7xl.relative
    header.flex.flex-col.mb-6
        img.w-16(src="~static/img/home-icon.svg")
        h1(v-html="title")
    section
        //- .video
        //-     iframe(width='100%' height='100%' src='https://www.youtube-nocookie.com/embed/kBar9b_0B0g?rel=0&modestbranding=0&showinfo=0&controls=0' frameborder='0' allowfullscreen='')
        .copy
            p.title.mt-12(v-html="data.title")
            //- p.sub-title.mt-12(v-html="data.title")
            p(v-html="data.copy")
    footer
        button.primary(@click='handleView') {{data.button}}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ data: 'outroData' }), ...mapState(['view', 'result', 'title']) },
    mounted() {
        // this.$nextTick(() => {
        //     this.$store.dispatch('audio/handleAudio', { mode: 'stop', audioId: 'music' })
        //         (this.result == 'draw' || this.result == 'lose') ? this.$store.dispatch('audio/handleAudio', { mode: 'play', audioId: 'game_lose' }) : this.$store.dispatch('audio/handleAudio', { mode: 'play', audioId: 'game_win' })
        // })
        this.$nextTick(() => {
            this.$store.dispatch('audio/handleAudio', { mode: 'stop', audioId: 'music' }),
             (this.result == 'draw' || this.result == 'lose') ? this.$store.dispatch('audio/handleAudio', { mode: 'play', audioId: 'game_lose' }) : this.$store.dispatch('audio/handleAudio', { mode: 'play', audioId: 'game_win' })
        // })
        })
    },
    methods: {
        handleView() {
            this.$store.commit('handleRestart')
        },
    },
}
</script>

<style lang='sass' scoped>
.outro-module
    @include flex-center-fill
    header, section, footer
        @include flex-center-fill
    flex-direction: column
    width: 100%
    height: 100%
    max-width: 95%
    max-height: 95%
    // border: 8px solid $xm-primary
    // border-left: 16px solid $xm-primary
    // border-right: 16px solid $xm-primary
    border-radius: 40px
    padding-bottom: 1rem
    z-index: 99
    header
        width: 100%
        img
            max-width: 50%
            margin: 0 auto
            padding-top: 3vh
        h1
            @include large-title
            font-size: clamp(2rem, 9vw, 5rem)
            text-transform: uppercase
            color: $xm-white
            -webkit-text-stroke-width: 1px
            -webkit-text-stroke-color: $xm-gray
       
    section
        z-index: 10
        .copy
            width: 80vw
            height: 100%
        p
            font-weight: 400
            font-size: 1.65rem
            line-height: 1.5
            padding-top: 1rem
            color: $xm-white
            margin-bottom: 1rem
            &.title
                @include x-font-bold
                line-height: 1
                letter-spacing: -4px
                font-size: clamp(2rem, 9vw, 5rem)
                font-weight: bold
                margin: 10px auto
                width: 100%
                color: $xm-white
                padding-bottom: 0.5rem
                -webkit-text-stroke: 1px $xm-primary
                // margin-bottom: 1rem

    footer
        button
            align-self: flex-end
            margin: 2rem 0.5rem 0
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
