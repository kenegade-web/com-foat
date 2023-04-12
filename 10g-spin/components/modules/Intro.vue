<template lang='pug'>
.intro-module#intro
    header
        h2 {{data.header}}
        h1 10G Spin
    section(v-if='!howto')
        header
        section
            p(v-html="data.copy")
        footer
            button.primary(@click='handleView') {{data.button}}
    section(v-else)
        .how-to(v-if='showForm')
            ul
                li Play <strong>Xfinity 10G Spin</strong> for a chance to win a $10 gift card of your choice.
                li Get the most right in the shortest time to earn the top spot on the Wall of Fame!
            ModulesForm
        .flex(v-else)
            div
                h3.text-4xl {{data.form.confirmation.header}}
                p.mb-8 {{data.form.confirmation.copy}}
                button.primary(@click='handleStart') {{data.form.confirmation.button}}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
export default {
    computed: { ...mapGetters({ data: 'introData' }), ...mapState(['view', 'howto', 'showForm']) },
    methods: {
        handleView() {
            this.$store.commit('handleView')
        },
        handleStart() {
            this.$store.commit('handleStart')
        },
    },
}
</script>

<style lang='sass' scoped>
.intro-module
    @include flex-center-fill
    max-width: 90%
    margin-right: -20%
    flex-flow: column
    color: white
    z-index: 5
    header, section, footer
        display: flex
        flex-flow: column
        justify-content: flex-start
        text-align: left
        width: 100%
    header
        h1
            @mixin x-font-bold
            font-size: 8rem
            margin-bottom: -1rem
        h2
            font-size: 2rem
            font-weight: 400
            margin-bottom: -1rem
    section
        p
            font-size: 1.5rem
        ul
            list-style: disc
            font-size: 1.5rem
            line-height: 2rem
            margin-bottom: 1.5rem
            margin-left: 1rem
            li
              margin-bottom: 1.5rem
    footer
        button
            margin-top: 2.5rem
            border: 5px solid
            width: 40%
            padding: 1rem 1rem 0.6rem 1rem
            border-radius: 17px
            font-size: 1.5rem
            font-weight: 400
            // text-transform: uppercase
            &:hover
              background: white
              color: $spin-primary

</style>
