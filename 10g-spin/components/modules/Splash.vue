<template lang='pug'>
.intro-module#intro
    header(:class="{small: howto}")
        h2 {{data.header}}
        h1 10G Spin
    section(v-if='!howto')
        header
        section
        p 10G Spin is no longer available.<br>Game winners from the Reliability Showcase have been notified. Visit the following to learn more about the Xfinity 10G Network:
        p &nbsp;
        ul
            li
                a(href="ComcastNow.com/Xfinity10G") ComcastNow.com/Xfinity10G
            li Missions on Xchange
            li mySource
        footer
            //- button.primary(@click='handleView') {{data.button}}
    section(v-else)
        .how-to(v-if='showForm')
            ul
                li Play <strong>Xfinity 10G Spin</strong> for a chance to win a $10 gift card of your choice.
                li Get the most right in the shortest time to earn the top spot on the Wall of Fame!
            ModulesForm
        .flex(v-else)
            div
                h3.text-6xl.my-12 {{data.form.confirmation.header}}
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
        transition: all 1s
        h1
            @mixin x-font-bold
            font-size: 8rem
            margin-bottom: -1rem
            transition: all 1s
        h2
            font-size: 2rem
            font-weight: 400
            margin-bottom: -1rem
            transition: all 1s
        &.small
          h1
            font-size: 6rem
          h2
             font-size: 1.5rem
    section
        h3
          font-size: 2.25rem
        p
            font-size: 1.5rem
        ul
            max-width: 600px
            list-style: disc
            font-size: 1.35rem
            line-height: 2rem
            margin-bottom: 1.5rem
            margin-left: 1rem
            li
              margin-bottom: 1.15rem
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
@media (max-height: 700px) and (orientation: landscape)
    .intro-module
        scale: 0.9
        margin-left: -15%
        header
            width: 115%
        section
            width: 115%
            p
                max-width: 90%
            ul
                max-width: 100%        
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: portrait)
    .intro-module
        scale: 1
        margin-right: -5%
        justify-content: flex-start
        padding: 2rem 0.5rem 0 1rem
        header
            h1
                font-size: 6rem
        section
            p
                max-width: 96%  
@media only screen and (min-device-width: 320px) and (max-device-width: 920px) and (orientation: landscape)
    .intro-module
        scale: 1
        margin-left: -5%
        header
            width: 100%
        section
            width: 100%
            p
                max-width: 90%
            ul
                max-width: 100%    
</style>
