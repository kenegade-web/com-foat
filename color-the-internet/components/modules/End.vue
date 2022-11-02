<template lang='pug'>
.end-module
    .modal(v-if='win')
        .end-map
            ModulesMiniMap
        .copy
            h1(v-if='currentScore == 12') {{ results.win.head }}
            h1(v-else) {{ results.win.head2 }}
            p(v-if='currentScore == 12') {{ results.win.subhead }}
            p(v-else) {{ results.win.subhead2 }}
        .button
            button(@click='handleRestart') Play Again
            button.glow(@click='handleRestart') Play Again
    .modal(v-else)
        .end-map
            ModulesMiniMap
        .copy
            h1(v-if='currentScore >= 5') {{ results.lose.head }}
            h1(v-else) {{ results.lose.head2 }}
            p(v-if='currentScore >= 5')  {{ results.lose.subhead }}
            p(v-else)  {{ results.lose.subhead2 }}
            p(v-if='currentScore < 5') Click below to learn more.
            a(v-if='currentScore < 5' href='https://mysource.comcast.com/sites/hq-site/next-generation-wifi/SitePageModern/797958/team-unbeatable') Learn More

        .button
            button(@click='handleRestart') Play Again
            button.glow(@click='handleRestart') Play Again
</template>

<script>
import { animations } from '@/assets/js'
import { mapState, mapGetters } from 'vuex'
export default {
    mixins: [animations],
    computed: {
        ...mapGetters({}),
        ...mapState(['results', 'currentScore', 'win']),
    },
    mounted() {
        this.handleAudio('volume-up', 'music')
        this.spinMap('-360')
        // remove current class
        const current = document.querySelectorAll('.empty')
        console.log(current.classList)
        current.forEach((el) => {
            el.classList.remove('current')
        })

        this.$store.commit('GA_STARTENDDATAPUSH', 'end')
    },
    methods: {
        handleRestart() {
            this.$store.commit('handleRestart')
        },
        handleAudio(mode, id) {
            console.log('mode:' + mode + '; id: ' + id)
            this.$store.dispatch('audio/handleAudio', {
                mode: mode,
                audioId: id,
            })
        },
    },
}
</script>

<style lang='sass' scoped>
.end-module
    @include full
    @include flex-center
    top: 0
    .modal
        width: 50vw
        height: 97vh
        min-width: 600px
        border: 6px solid white
        background: transparentize($st-dark, 0.4)
        border-radius: 12px
        display: flex
        flex-direction: column
        justify-content: space-evenly
        padding: 1rem 2rem
        .copy
            font-size: 1.6rem
            letter-spacing: -0.015em
            line-height: 1.25
            display: flex
            flex-direction: column
            justify-content: center
            h1
                width: 100%
                font-size: 2.5rem
                text-transform: uppercase
                margin-bottom: 1rem
            a
                @include x-font
                font-size: 1.5rem
                color: $x-yellow
                text-decoration: underline
                margin: 1.5rem 0 0 0
        .button
            width: 100%
            height: 100px
            display: flex
            justify-content: center
            align-items: center
            z-index: 200
            button
                background: transparentize($st-dark, 0.6)
                padding: 0.9rem 0.5rem 0.6rem 0.5rem
                font-size: 1.3rem
                border: 4px solid
    .end-map
        display: flex
        justify-content: center
        margin-bottom: 25px
        .minimap-module
            position: relative
            width: 20vh
            height: 20vh
            right: 7px
            top: 8vh

</style>
