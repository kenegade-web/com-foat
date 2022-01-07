<template lang='pug'>
.end-module
    .modal(v-if='win')
        .end-map
            ModulesMiniMap
        .copy
            h1 You Earned {{ currentScore }} Miles!
            p {{ results.win.subhead }}
        .button
            button(@click='handleRestart') Play Again
            button.glow(@click='handleRestart') Play Again
    .modal(v-else)
        .end-map
            ModulesMiniMap
        .copy
            h1 You Earned {{ currentScore }} Miles!
            p {{ results.lose.subhead }}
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
        width: 30vw
        height: 60vh
        min-width: 600px
        border: 6px solid white
        background: transparentize($st-dark, 0.2)
        border-radius: 12px
        display: flex
        flex-direction: column
        justify-content: space-evenly
        padding: 1rem 2rem
        .copy
            font-size: 1.8rem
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
        .button
            width: 100%
            height: 100px
            display: flex
            justify-content: center
            align-items: center
    .end-map
        display: flex
        justify-content: center
        margin-bottom: 25px
        .minimap-module
            position: relative
            top: auto
            right: auto
</style>
