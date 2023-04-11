<template lang='pug'>
.outro-module.text-white
    #outro.outro.relative
        header
            h2.mt-4.mb-0.text-3xl.text-white {{data.header}}
            h1.text-12xl.text-white 10G Spin
        section.flex-col
            p.title.text-5xl.mt-12(v-if='win' v-html='data.win.title')
            p.title.text-4xl.mt-12(v-else) You Scored {{ entry.score }} out of 10
            p(v-if='win' v-html='data.win.copy')
            p(v-else v-html='data.lose.copy')
            footer
                button.primary(@click='handleView' v-if='win') {{data.win.button}}
                button.primary(@click='handleView' v-else) {{data.lose.button}}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({  data: 'outroData' }), ...mapState(['view', 'win', 'entry']) },
    methods: {
        handleView() {
            this.$store.commit('handleRestart')
        },
    },
}
</script>

<style lang='sass' scoped>
.outro-module
    @include flex-left-fill
    header, section, footer
        // @include flex-fill
        flex-direction: column
        text-align: left
    .outro
        display: flex
        flex-direction: column
        background: url(/img/chevron_wedge.png)
        background-size: cover
        width: 100%
        height: 100%
        z-index: 99
        section
            padding: 0.5rem
            max-width: 80%
            margin: 0 10%
        footer
            button
                align-self: flex-end
                margin-bottom: 4%

//


@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .outro-module
        .outro
            header
                max-height: 50px
            section
                padding: 0.5rem
                max-width: 70%
                margin: 0 auto
                img.mtm
                    max-width: 78%
            footer
                button
                    height: 80px
                    margin-bottom: 5%
                    line-height: 1
                    font-size: 2rem
        .howto
            header
                img.mtm
                    max-width: 36%
            section
                padding: 0
                max-width: 92%
                min-height: auto
                margin: 2.5% auto
                img.mtm
                    max-width: 78%
            footer
                height: auto
                button
                    height: 80px
                    margin-bottom: 2.5%
                    line-height: 1
                    font-size: 2rem

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .outro-module
        .outro
            section
                padding: 0
                max-width: 100%
                margin: 0
                img.mtm
                    max-width: 95%
                    margin-left: 5%
            footer
                button
                    align-self: center
                    margin-bottom: 0
                    max-width: 80%
                    height: 100px
                    line-height: 1
                    font-size: 2rem
        .howto
            width: 100%
            height: 100%
            max-width: 95%
            max-height: 95%
            header
                height: 50%
                img.mtm
                    max-width: 92%
            section
                flex-flow: row wrap
                padding: 0
                max-width: 100%
                margin: 0
                min-height: 420px
                img.board
                    border: 14px double #ffffff
                    box-shadow: 0 0 10px #b0b0b0
                    width: 76%
                    max-width: 100%
                    margin-right: 0
                    margin-bottom: 7.5%
                div
                    margin-left: 0
                    p
                        font-size: 1.7rem
                        font-weight: 400
                        line-height: 1.1
                        &:last-child
                            max-width: 95%
                            margin: 0 auto
                            padding: 0
            footer
                button
                    max-width: 80%
                    height: 100px
                    margin-bottom: 7.5%
                    line-height: 1
                    font-size: 2rem

</style>
