<template lang="pug">
.hud-screen
    .button(v-if='view === "select"', v-for='(category, i) in categories')
        button.select(
            @click='handleButton(`category-${i + 1}`)',
            :disabled='freeze'
        ) {{ category }}
        button.select.glow(:disabled='freeze') {{ category }}
    .button.letter(
        v-if='view === "start"',
        v-for='(option, i) in answers',
        :class='currentCategory'
    )
        button(@click='handleButton(`category-${i + 1}`)', :disabled='freeze') {{ option }}
        button.glow(:disabled='freeze') {{ option }}
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { animations } from '@/assets/js'
export default {
    mixins: [animations],
    computed: { ...mapGetters({}), ...mapState(['data', 'view', 'currentCategory', 'categories', 'answers', 'freeze']) },
    methods: {
        handleButton(val) {
            this.$store.commit('handleFreeze', true)
            this.screensLeft()
        },
    }
}
</script>

<style lang="sass" scoped>
.hud-screen
    display: flex
    flex-wrap: wrap
    justify-content: center
    align-content: space-evenly
    width: 100vw
    height: 100%
    min-height: 300px
    @media(max-width: 600px)
        justify-content: space-evenly
    .button
        flex: auto
        display: flex
        max-width: 280px
        width: 100%
        justify-content: center
        align-items: center
        &.letter
            button
                padding: 1.1rem 2.5rem 0.5rem 2.5rem
                font-size: 2rem
        @media(max-width: 600px)
            max-width: 200px
        button
            position: absolute
            display: block
            width: 260px
            font-size: 1.3rem
            border: 6px solid
            text-transform: uppercase
            border-radius: 50px
            padding: 1.5rem 0.5rem 1.2rem 0.5rem
            background: $st-black
            z-index: 10
            &.correct
                animation: correct 2s ease infinite
            &.incorrect
                animation: incorrect 2s ease infinite
            &.glow
                filter: url(#blur)
                pointer-events: none
                background: none
            @media(max-width: 667px)
                width: 240px
</style>
