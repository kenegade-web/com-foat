<template lang='pug'>
.intro-module
    #intro.intro(v-if='!howto')
        header
            img.logo(src='img/cb9-logo.svg')
        section.flex-col
            //- img.logo(src='img/mm-logo.svg')
            p(v-html='data.copy')
        footer
            button.primary(@click='handleView' v-html='data.button')
            p(v-html='data.copy2')
    .howto(v-else)
        header
            img.logo(src='img/cb9-logo.svg')
        section.form-wrap.flex(v-if='showForm')
            .info
                span(v-html='data.howto.copy[0]')
                p(v-html='data.howto.copy[1]')
                p(v-html='data.howto.copy[2]')
            .form
                ModulesForm
        section.flex.last-step(v-else)
            .confirm
                p(v-html='data.confirm.title')
                p.hint(v-html='data.confirm.copy')
            button.primary(@click='handleNext' v-html='data.confirm.button')
        footer

</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ data: 'introData' }), ...mapState(['view', 'howto', 'showForm']) },
    methods: {
        handleView() {
            this.$store.commit('handleView')
        },
        handleNext() {
            this.$store.commit('handleView')
            this.$store.commit('handlePlayVideo', true)
            setTimeout(() => {
                this.$store.commit('handleQuestion')

            }, 500)
        }
    },
}
</script>

<style lang='sass' scoped>
.intro-module
    @include flex-center-fill
    width: 78%
    height: 78%
    header, section, footer
        @include flex-center-fill
    .intro, .howto
        display: flex
        flex-direction: column
        width: 100%
        height: 100%
        min-height: 380px
        max-height: 580px
        z-index: 99
        p
            font-size: 1.5rem
            padding: 1rem 0.5rem
            line-height: 1.2
            font-weight: 300
        strong
            font-size: 1.5rem !important
        header
            height: 22.5%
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
            p
                width: 70%
                font-size: 1.15rem
                margin-top: 1.5rem
    .intro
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
            padding: 1rem
            font-size: 1.5rem
            .hint
                color: $cb9-secondary
        header
            background: $cb9-white
        section
            height: 65%
            &.last-step
                flex-flow: column
                justify-content: space-around
        footer
            height: 5%
            button
                align-self: flex-end

//

@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .intro-module
        .intro
            header, section, footer
                z-index: 2
            header
                max-height: 50px
            section
                padding: 0.5rem
                max-width: 70%
                margin: 0 auto
                img.logo
                    max-width: 78%
            footer
                button
                    height: 80px
                    margin-bottom: 5%
                    line-height: 1
                    font-size: 2rem
        .howto
            header
                img.logo
                    max-width: 36%
            section
                padding: 0
                max-width: 94%
                min-height: auto
                margin: 2.5% auto
                div
                    margin: 0
                    padding-left: 1rem
                img.logo
                    max-width: 78%
            footer
                height: auto
                button
                    height: 80px
                    margin-bottom: 2.5%
                    line-height: 1
                    font-size: 2rem
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .intro-module
        .intro
            header, section, footer
                z-index: 2
            header
                align-items: flex-start
                margin-top: 1rem
            section
                padding: 0
                max-width: 100%
                margin: 0
                p
                    padding: 1rem 0.5rem 0 0.5rem
                img.logo
                    max-width: 88%
                    margin: 0 5% 0 7%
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
                img.logo
                    max-width: 88%
                    margin: 0 4% 0 8%
                    z-index: 2
            section
                flex-flow: row wrap
                padding: 0
                max-width: 100%
                margin: 0
                min-height: 420px
                div
                    margin: 1.5rem 1.5rem 0 1.5rem
                    padding: 0.5rem 0.25rem 1.5rem 0.25rem
                    &.last-step
                        margin-left: 1.5rem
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
