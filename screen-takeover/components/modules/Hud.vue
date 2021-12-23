<template lang="pug">
.hud-screen
    .button.start(v-if='view === "start"', key='1')
        button(@click='handleView("intro")', :disabled='freeze') take the screens
        button.glow(:disabled='freeze') take the screens
    .button.howto(v-if='view === "intro"', key='2')
        button(@click='handleView("select")', :disabled='freeze') take the screens
        button.glow(:disabled='freeze') take the screens
    .button(v-if='view === "select"', v-for='(category, i) in data.categories')
        button.select(
            @click='handleButton(`category-${i + 1}`)',
            :style='{ borderColor: colors[i] }',
            :disabled='freeze'
        ) {{ category }}
        button.select.glow(
            :style='{ borderColor: colors[i] }',
            :disabled='freeze'
        ) {{ category }}
    .button.letter(
        v-if='view === "question"',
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
    computed: {
        ...mapGetters({}),
        ...mapState([
            'data',
            'view',
            'currentCategory',
            'categories',
            'colors',
            'answers',
            'freeze',
        ]),
    },
    methods: {
        handleButton(val) {},
        handleView(val) {
            this.$store.commit('handleView', val)
        },
    },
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
    visibility: hidden
    z-index: 100
    @media(max-width: 600px)
        justify-content: space-evenly
    .button
        flex: auto
        display: flex
        max-width: 280px
        width: 100%
        height: 80px
        justify-content: center
        align-items: center
        &.letter
            button

                padding: 1.1rem 2.5rem 0.5rem 2.5rem
                font-size: 2rem
        &.start
            button
                width: 400px
                padding: 0.9rem 2.5rem 0.5rem 2.5rem
                font-size: 2rem
                color: white
                border-color: $x-yellow
                background: transparentize($st-black, 0.35)
        &.howto
            button
                width: 400px
                padding: 0.9rem 2.5rem 0.5rem 2.5rem
                font-size: 2rem
                background: transparentize($st-black, 0.35)
        @media(max-width: 600px)
            max-width: 200px
        button
            position: absolute
            display: block
            width: 260px
            color: white
            border-color: white
            font-size: 1.2rem
            border: 6px solid
            text-transform: uppercase
            border-radius: 50px
            padding: 0.8rem 0.5rem 0.6rem 0.5rem
            background: transparentize($st-black, 0.1)
            z-index: 10
            &.glow
                filter: url(#blur)
                pointer-events: none
                background: none
            @media(max-width: 667px)
                width: 240px
</style>
